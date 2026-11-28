// Shared helpers for the tooling icon packs.
// Sprites are written tight and centred into the 12x12 tile glyph area by `fit`.
export const fit = rows => {
    const w = Math.max(...rows.map(row => row.length));
    const left = Math.floor((12 - w) / 2);
    const top = Math.floor((12 - rows.length) / 2);
    return [
        ...Array(top).fill('.'.repeat(12)),
        ...rows.map(row => ('.'.repeat(left) + row).padEnd(12, '.')),
    ];
};
export const tile = (colors, sprite) => ({ kind: 'tile', colors, glyph: fit(sprite) });
export const WHITE = '#FFFFFF';

