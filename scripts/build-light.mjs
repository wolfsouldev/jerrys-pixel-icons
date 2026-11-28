import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { projectRoot } from './validate-theme.mjs';

// Light colour themes show icons on white. Icons whose outline is pale (white pages, yellow
// logos...) would melt into the editor, so we derive "-light" artwork that darkens only
// the low-contrast outline pixels. Interior colours are untouched.
export const MIN_EDGE_CONTRAST = 1.6;
export const TARGET_CONTRAST = 2.8;
export const OUTLINE_SHARE = 0.4;

const RECT = /<rect x="(\d+)" y="(\d+)" width="(\d+)" height="(\d+)" fill="(#[0-9A-Fa-f]{6})" \/>/g;
const channel = value => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const rgb = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
const luminance = hex => {
    const [r, g, b] = rgb(hex).map(channel);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
export const contrastOnWhite = hex => 1.05 / (luminance(hex) + 0.05);

export function darken(hex) {
    let factor = 1;
    let color = hex;
    while (contrastOnWhite(color) < TARGET_CONTRAST && factor > 0.05) {
        factor -= 0.05;
        color = `#${rgb(hex).map(v => Math.round(v * factor).toString(16).padStart(2, '0')).join('').toUpperCase()}`;
    }
    return color;
}

export function parseSvg(svg) {
    const grid = new Map();
    for (const [, x, y, w, h, fill] of svg.matchAll(RECT)) {
        for (let j = +y; j < +y + +h; j++) {
            for (let i = +x; i < +x + +w; i++) {
                grid.set(`${i},${j}`, fill.toUpperCase());
            }
        }
    }
    return grid;
}

const isEdge = (grid, i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([di, dj]) => !grid.has(`${i + di},${j + dj}`));

/** Returns light artwork as SVG text, or null if the icon already reads well on white. */
export function lightVariant(svg) {
    const grid = parseSvg(svg);
    const edges = [...grid].filter(([key]) => isEdge(grid, ...key.split(',').map(Number)));
    if (!edges.length) {
        return null;
    }
    const weak = edges.filter(([, color]) => contrastOnWhite(color) < MIN_EDGE_CONTRAST);
    if (weak.length / edges.length < OUTLINE_SHARE) {
        return null;
    }
    const recolored = new Map(grid);
    for (const [key, color] of weak) {
        recolored.set(key, darken(color));
    }
    const rects = [];
    for (let y = 0; y < 16; y++) {
        for (let x = 0; x < 16; x++) {
            const color = recolored.get(`${x},${y}`);
            if (color) {
                rects.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="${color}" />`);
            }
        }
    }
    return `<?xml version="1.0" encoding="UTF-8" ?>\n<svg version="1.1" width="16" height="16" ` +
        `xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">\n${rects.join('\n')}\n</svg>\n`;
}

export function main(root = projectRoot) {
    const catalogPath = resolve(root, 'catalog/icons.json');
    const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
    let count = 0;
    for (const group of ['files', 'folders']) {
        for (const entry of catalog[group]) {
            const icon = entry.icon ?? entry.id;
            if (icon.endsWith('-light')) {
                continue;
            }
            const closed = lightVariant(readFileSync(resolve(root, `icons/${group}/${icon}.svg`), 'utf8'));
            const open = group === 'folders' ?
                lightVariant(readFileSync(resolve(root, `icons/${group}/${icon}-open.svg`), 'utf8')) : null;
            if (!closed && !open) {
                delete entry.lightIcon;
                continue;
            }
            // Folders need both states in the light set, so derive each independently with a fallback.
            const light = `${icon}-light`;
            const sources = group === 'folders' ? [['', closed, icon], ['-open', open, `${icon}-open`]] : [['', closed, icon]];
            for (const [suffix, svg, source] of sources) {
                const content = svg ?? readFileSync(resolve(root, `icons/${group}/${source}.svg`), 'utf8');
                writeFileSync(resolve(root, `icons/${group}/${light}${suffix}.svg`), content);
            }
            entry.lightIcon = light;
            count++;
        }
    }
    writeFileSync(catalogPath, `${JSON.stringify(catalog, null, 2)}\n`);
    console.log(`Derived light artwork for ${count} icons.`);
    return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    process.exitCode = main();
}
