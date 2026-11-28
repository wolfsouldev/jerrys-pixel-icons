// Pixel-art helpers: turn small ASCII grids into the crisp 16x16 SVG format used by the theme.

export const SIZE = 16;

const FOLDER_CLOSED = [
    '................',
    'AAAAAA..........',
    'AAAAAAAAAAAAAAA.',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    '................',
    '................',
];

const FOLDER_OPEN = [
    '................',
    'AAAAAA..........',
    'AAAAAAAAAAAAAA..',
    'AAAAAAAAAAAAAA..',
    'AAAAAAAAAAAAAA..',
    'AAABBBBBBBBBBBBB',
    'AAABBBBBBBBBBBBB',
    'AABBBBBBBBBBBBBB',
    'AABBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBBB',
    'ABBBBBBBBBBBBBB.',
    'BBBBBBBBBBBBBBB.',
    'BBBBBBBBBBBBBB..',
    'BBBBBBBBBBBBBB..',
    '................',
    '................',
];

// Folder glyphs are 8x8: '#' = glyph colour, '+' = accent colour, '.' = folder body.
export const FOLDER_GLYPH = { size: 8, closed: [6, 5], open: [5, 5] };

const TILE = [
    '.AAAAAAAAAAAAAA.',
    ...Array(14).fill('ABBBBBBBBBBBBBBC'),
    '.CCCCCCCCCCCCCC.',
];
// Tile glyphs are up to 12x12 at (2,2): '#' = ink, '+' = accent, '.' = tile body.
export const TILE_GLYPH = { size: 12, at: [2, 2] };

function overlay(grid, glyph, [ox, oy], map, size, label) {
    if (glyph.length > size || glyph.some(row => row.length > size)) {
        throw new Error(`${label}: glyph must fit in ${size}x${size}.`);
    }
    glyph.forEach((row, y) => [...row].forEach((ch, x) => {
        if (ch === '.' || ch === ' ') {
            return;
        }
        if (!Object.hasOwn(map, ch)) {
            throw new Error(`${label}: unknown glyph character "${ch}".`);
        }
        grid[oy + y][ox + x] = map[ch];
    }));
}

export function folderGrid(def, open, label) {
    const grid = (open ? FOLDER_OPEN : FOLDER_CLOSED).map(row => [...row]);
    const at = open ? FOLDER_GLYPH.open : FOLDER_GLYPH.closed;
    overlay(grid, def.glyph, at, { '#': 'C', '+': 'D' }, FOLDER_GLYPH.size, label);
    const { dark, base, glyph, accent } = def.colors;
    return { grid, palette: { A: dark, B: base, C: glyph, D: accent ?? glyph } };
}

export function tileGrid(def, label) {
    const grid = TILE.map(row => [...row]);
    overlay(grid, def.glyph, TILE_GLYPH.at, { '#': 'D', '+': 'E' }, TILE_GLYPH.size, label);
    const { hi, body, shade, ink, accent } = def.colors;
    return { grid, palette: { A: hi, B: body, C: shade, D: ink, E: accent ?? ink } };
}

export function freeGrid(def, label) {
    if (def.grid.length !== SIZE || def.grid.some(row => row.length !== SIZE)) {
        throw new Error(`${label}: free grids must be ${SIZE}x${SIZE}.`);
    }
    return { grid: def.grid.map(row => [...row]), palette: def.colors };
}

export function fileGrid(def, label) {
    if (def.kind === 'free') {
        return freeGrid(def, label);
    }
    if (def.kind === 'tile') {
        return tileGrid(def, label);
    }
    throw new Error(`${label}: unknown kind "${def.kind}".`);
}

const HEX = /^#[0-9A-Fa-f]{6}$/;

export function toSvg({ grid, palette }, label = 'icon') {
    const rects = [];
    // Horizontal runs per colour, merged downwards when they repeat exactly.
    const open = new Map();
    for (let y = 0; y <= SIZE; y++) {
        const runs = new Map();
        if (y < SIZE) {
            let x = 0;
            while (x < SIZE) {
                const ch = grid[y][x];
                let end = x;
                while (end + 1 < SIZE && grid[y][end + 1] === ch) {
                    end++;
                }
                if (ch !== '.') {
                    runs.set(`${x}:${end - x + 1}:${ch}`, { x, w: end - x + 1, ch });
                }
                x = end + 1;
            }
        }
        for (const [key, rect] of open) {
            if (!runs.has(key)) {
                rects.push(rect);
                open.delete(key);
            }
        }
        for (const [key, run] of runs) {
            if (open.has(key)) {
                open.get(key).h++;
            } else {
                open.set(key, { ...run, y, h: 1 });
            }
        }
    }
    rects.sort((a, b) => a.y - b.y || a.x - b.x);
    const lines = rects.map(({ x, y, w, h, ch }) => {
        const color = palette[ch];
        if (!HEX.test(color ?? '')) {
            throw new Error(`${label}: no valid colour for "${ch}".`);
        }
        return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${color.toUpperCase()}" />`;
    });
    return `<?xml version="1.0" encoding="UTF-8" ?>\n<svg version="1.1" width="16" height="16" ` +
        `xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">\n${lines.join('\n')}\n</svg>\n`;
}
