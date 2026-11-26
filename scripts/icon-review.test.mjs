import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { parse } from 'yaml';
import { readIconChanges, renderIconReview } from './icon-review.mjs';

test('PR artwork workflow is read-only and exposes only the report', () => {
    const workflow = parse(readFileSync(new URL('../.github/workflows/icon-review.yml', import.meta.url), 'utf8'));
    assert.deepEqual(Object.keys(workflow.on), ['pull_request']);
    assert.deepEqual(workflow.permissions, { contents: 'read' });
    assert.deepEqual(Object.keys(workflow.jobs), ['preview']);
    const { steps } = workflow.jobs.preview;
    assert.equal(steps[0].with['persist-credentials'], false);
    assert.ok(steps.at(-1).uses.startsWith('actions/upload-artifact@'));
    assert.equal(steps.at(-1).with.path, 'dist/icon-review/index.html');
    assert.doesNotMatch(JSON.stringify(workflow), /secrets\.|pull-requests.*write/);
});

test('diff report includes only changed SVGs, encodes XML and never dereferences symlinks', t => {
    const root = mkdtempSync(join(tmpdir(), 'icon-review-'));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const git = (...args) => execFileSync('git', args, { cwd: root, stdio: 'pipe' });
    const commit = name => {
        git('add', '.');
        git('-c', 'user.email=test@example.com', '-c', 'user.name=Test', '-c', 'commit.gpgsign=false', 'commit', '-qm', name);
    };
    git('init', '-q');
    const path = name => join(root, 'icons/files', name);
    mkdirSync(path(''), { recursive: true });
    const svg = color => `<svg xmlns="http://www.w3.org/2000/svg"><rect width="16" height="16" fill="${color}"/></svg>`;
    writeFileSync(path('changed.svg'), svg('red'));
    writeFileSync(path('removed.svg'), svg('blue'));
    writeFileSync(path('untouched.svg'), svg('green'));
    commit('before');

    writeFileSync(path('changed.svg'), svg('green'));
    rmSync(path('removed.svg'));
    writeFileSync(path('added<&>.svg'), svg('yellow'));
    writeFileSync(path('non-icon.txt'), 'No SVG');
    symlinkSync('untouched.svg', path('linked.svg'));
    commit('after');

    const report = readIconChanges('HEAD^', 'HEAD', root);
    assert.deepEqual(report.changes.map(item => item.status), ['A', 'M', 'A', 'D']);
    const changed = report.changes.find(item => item.status === 'M');
    assert.equal(Buffer.from(changed.before.base64, 'base64').toString(), svg('red'));
    assert.equal(Buffer.from(changed.after.base64, 'base64').toString(), svg('green'));
    assert.equal(report.changes.find(item => item.path.endsWith('/linked.svg')).after.base64, undefined);
    const html = renderIconReview(report);
    assert.match(html, /added&lt;&amp;&gt;\.svg/);
    assert.match(html, /default-src 'none'/);
    assert.doesNotMatch(html, /untouched\.svg|non-icon\.txt|<svg/);
    assert.match(renderIconReview(readIconChanges('HEAD', 'HEAD', root)), /No hay cambios/);
});
