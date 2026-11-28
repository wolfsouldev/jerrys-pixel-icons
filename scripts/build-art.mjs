import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { fileGrid, folderGrid, toSvg } from './art/render.mjs';
import { projectRoot } from './validate-theme.mjs';

// Draws SVGs for every pack in scripts/art/packs/*.mjs. With --catalog it also upserts
// each pack entry (names, extensions, label, tags...) into catalog/icons.json.
const CATALOG_FIELDS = {
    files: ['extensions', 'names', 'languageIds', 'label', 'tags'],
    folders: ['names', 'label', 'tags'],
};

export async function loadPacks(root = projectRoot, only) {
    const dir = resolve(root, 'scripts/art/packs');
    const files = readdirSync(dir).filter(name => name.endsWith('.mjs') && (!only || only.includes(name.slice(0, -4)))).sort();
    return Promise.all(files.map(async name => ({ name, ...(await import(pathToFileURL(resolve(dir, name)).href)) })));
}

export async function main(args = process.argv.slice(2), root = projectRoot) {
    const mergeCatalog = args.includes('--catalog');
    const only = args.filter(arg => !arg.startsWith('--'));
    const packs = await loadPacks(root, only.length ? only : undefined);
    const upserts = { files: [], folders: [] };
    const extensions = packs.flatMap(pack => Object.entries(pack.extend ?? {}));
    let count = 0;
    for (const pack of packs) {
        for (const [id, def] of Object.entries(pack.files ?? {})) {
            const label = `${pack.name}:${id}`;
            writeFileSync(resolve(root, `icons/files/${def.icon ?? id}.svg`), toSvg(fileGrid(def, label), label));
            upserts.files.push([id, def, pack.pack]);
            count++;
        }
        for (const [id, def] of Object.entries(pack.folders ?? {})) {
            const label = `${pack.name}:${id}`;
            mkdirSync(resolve(root, 'icons/folders'), { recursive: true });
            writeFileSync(resolve(root, `icons/folders/${def.icon ?? id}.svg`), toSvg(folderGrid(def, false, label), label));
            writeFileSync(resolve(root, `icons/folders/${def.icon ?? id}-open.svg`), toSvg(folderGrid(def, true, label), label));
            upserts.folders.push([id, def, pack.pack]);
            count++;
        }
    }
    if (mergeCatalog) {
        const path = resolve(root, 'catalog/icons.json');
        const catalog = JSON.parse(readFileSync(path, 'utf8'));
        for (const group of ['files', 'folders']) {
            for (const [id, def, packTag] of upserts[group]) {
                const entry = { id };
                if (def.icon) {
                    entry.icon = def.icon;
                }
                for (const field of CATALOG_FIELDS[group]) {
                    if (def[field] !== undefined) {
                        entry[field] = def[field];
                    }
                }
                if (packTag) {
                    entry.tags = [...new Set([...(entry.tags ?? []), packTag])];
                }
                const index = catalog[group].findIndex(item => item.id === id);
                if (index === -1) {
                    catalog[group].push(entry);
                } else {
                    catalog[group][index] = { ...catalog[group][index], ...entry };
                }
            }
        }
        // `extend` adds aliases to icons that already exist (e.g. more image extensions).
        for (const [id, additions] of extensions) {
            const entry = catalog.files.find(item => item.id === id);
            if (!entry) {
                throw new Error(`extend: unknown file icon "${id}".`);
            }
            for (const field of ['extensions', 'names', 'languageIds']) {
                if (additions[field]) {
                    entry[field] = [...new Set([...(entry[field] ?? []), ...additions[field]])];
                }
            }
        }
        writeFileSync(path, `${JSON.stringify(catalog, null, 2)}\n`);
    }
    console.log(`Drew ${count} icons from ${packs.length} pack(s)${mergeCatalog ? ' and updated the catalog' : ''}.`);
    return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === new URL(import.meta.url).pathname) {
    main().then(code => { process.exitCode = code; }, error => { console.error(error.message); process.exitCode = 1; });
}
