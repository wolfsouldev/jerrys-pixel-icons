import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const escapeHtml = value => String(value).replace(/[&<>"']/g, char =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const maxAssetBytes = 256 * 1024;
const maxTotalBytes = 8 * 1024 * 1024;
const maxImages = 400;
const statusLabels = { A: 'Añadido', D: 'Eliminado', M: 'Modificado', T: 'Cambio de tipo' };

export function readIconChanges(baseRef, headRef, cwd) {
    const git = (...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 8 * 1024 * 1024 });
    const commit = ref => git('rev-parse', '--verify', '--end-of-options', `${ref}^{commit}`).trim();
    const base = commit(baseRef);
    const head = commit(headRef);
    const raw = git('diff', '--raw', '-z', '--no-abbrev', '--no-renames', base, head, '--', ':(glob)icons/**/*.svg').split('\0');
    const changes = [];
    let count = 0;
    let totalBytes = 0;
    function readImage(mode, hash) {
        if (mode === '000000') { return { message: 'No existe' }; }
        if (!/^100[0-7]{3}$/.test(mode)) { return { message: 'No es un archivo normal' }; }
        const size = Number(git('cat-file', '-s', hash));
        if (size > maxAssetBytes) { return { message: 'SVG demasiado grande' }; }
        if (totalBytes + size > maxTotalBytes) { return { message: 'Límite de imágenes alcanzado' }; }
        totalBytes += size;
        const svg = execFileSync('git', ['cat-file', 'blob', hash], { cwd, maxBuffer: maxAssetBytes });
        return { base64: svg.toString('base64') };
    }
    for (let index = 0; index + 1 < raw.length; index += 2) {
        const [oldMode, newMode, oldHash, newHash, status] = raw[index].slice(1).split(' ');
        const path = raw[index + 1];
        if (oldHash === newHash && oldMode !== '120000' && newMode !== '120000') { continue; }
        count++;
        if (changes.length >= maxImages) { continue; }
        changes.push({ path, status, before: readImage(oldMode, oldHash), after: readImage(newMode, newHash) });
    }
    return { changes, count, base, head };
}

export function renderIconReview({ changes, count, base, head }) {
    const previews = (side, label) => `<div class="sample"><span>${label}</span>${side.base64
        ? `<figure><img src="data:image/svg+xml;base64,${side.base64}" alt="" width="16" height="16"><img class="zoom" src="data:image/svg+xml;base64,${side.base64}" alt="" width="64" height="64"></figure>`
        : `<p>${escapeHtml(side.message)}</p>`}</div>`;
    return `<!doctype html>
<html lang="es"><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Antes y después · Jerry’s Pixel Icons</title>
<style>
*{box-sizing:border-box}body{margin:auto;padding:clamp(12px,4vw,36px);max-width:1100px;background:#f7f6f0;color:#242c27;font:16px/1.5 system-ui,sans-serif}
h1{line-height:1.15}h2{font-size:.94rem;margin:0 0 6px;overflow-wrap:anywhere}
.sheet{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,330px),1fr));gap:12px}
article{padding:14px;border:1px solid #c7cbbd;border-radius:8px;background:#fffefa}
.status{color:#46623c;font-size:.86rem} .pair{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px}
.sample{padding:8px;min-width:0;background:#eeeee3;border-radius:5px}
figure{min-height:80px;margin:0;display:flex;flex-wrap:wrap;gap:6px;align-items:center;justify-content:center}
img{image-rendering:pixelated}.zoom{background:#333;border:1px solid #777}
</style></head><body><main><h1>Antes y después</h1>
<p>${count} SVG con cambios · 16 px sobre claro y 64 px sobre oscuro</p>
<p><code>${escapeHtml(base.slice(0, 12))}</code> → <code>${escapeHtml(head.slice(0, 12))}</code></p>
${count > changes.length ? `<p>Mostrando los primeros ${changes.length} cambios.</p>` : ''}
${count ? '' : '<p>No hay cambios en los SVG de iconos.</p>'}
<div class="sheet">${changes.map(change => `<article><h2><code>${escapeHtml(change.path)}</code></h2>
<span class="status">${statusLabels[change.status] ?? 'Cambio'}</span><div class="pair">
${previews(change.before, 'Antes')}${previews(change.after, 'Después')}</div></article>`).join('\n')}
</div></main></body></html>\n`;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    try {
        const [base, head, destination = 'dist/icon-review/index.html'] = process.argv.slice(2);
        if (!base || !head || process.argv.length > 5) {
            throw new Error('Usage: node scripts/icon-review.mjs BASE HEAD [path/to/index.html]');
        }
        const report = readIconChanges(base, head);
        mkdirSync(dirname(destination), { recursive: true });
        writeFileSync(destination, renderIconReview(report));
        console.log(`${report.count} changed SVGs → ${destination}`);
    } catch (error) {
        console.error(error.message);
        process.exitCode = 1;
    }
}
