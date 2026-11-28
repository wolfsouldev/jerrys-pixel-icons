// Shared helpers for the media icon packs.
export const LETTERS = {
    G: ['###', '#..', '#.#', '#.#', '###'],
    I: ['###', '.#.', '.#.', '.#.', '###'],
    F: ['###', '#..', '##.', '#..', '#..'],
    T: ['###', '.#.', '.#.', '.#.', '.#.'],
    E: ['###', '#..', '##.', '#..', '###'],
    X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
    W: ['#...#', '#...#', '#.#.#', '##.##', '#...#'],
    A: ['.###.', '#...#', '#####', '#...#', '#...#'],
    M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'],
    0: ['###', '#.#', '#.#', '#.#', '###'],
    1: ['.#.', '##.', '.#.', '.#.', '###'],
    5: ['###', '#..', '###', '..#', '###'],
    L: ['#..', '#..', '#..', '#..', '###'],
    BL: ['.##', '.#.', '.#.', '#..', '.#.', '.#.', '.##'],
    BR: ['##.', '.#.', '.#.', '..#', '.#.', '.#.', '##.'],
};

// parts: [{ rows, dy = 0, ch = '#' }] laid out left to right with a 1px gap.
export function compose(parts) {
    const height = Math.max(...parts.map(part => (part.dy ?? 0) + part.rows.length));
    const rows = Array.from({ length: height }, () => '');
    parts.forEach((part, index) => {
        const width = part.rows[0].length;
        for (let y = 0; y < height; y++) {
            const row = part.rows[y - (part.dy ?? 0)];
            const cells = row ? [...row].map(c => (c === '#' ? (part.ch ?? '#') : '.')).join('') : '.'.repeat(width);
            rows[y] += (index ? '.' : '') + cells;
        }
    });
    return rows;
}
export const letter = (name, extra = {}) => ({ rows: LETTERS[name], ...extra });
export const pad = (top, rows) => [...Array(top).fill(''), ...rows];
export const tile = (colors, glyph) => ({ kind: 'tile', colors, glyph });

export function julia() {
    const grid = Array.from({ length: 16 }, () => Array(16).fill('.'));
    const dot = (x, y, a, b) => ['.aaa.', 'aaaaa', 'aaaaa', 'aaaaa', '.bbb.'].forEach((row, j) =>
        [...row].forEach((c, i) => { if (c !== '.') { grid[y + j][x + i] = c === 'a' ? a : b; } }));
    dot(5, 1, 'R', 'r');
    dot(1, 8, 'G', 'g');
    dot(9, 8, 'P', 'p');
    return {
        kind: 'free',
        colors: { R: '#CB3C33', r: '#8E2620', G: '#389826', g: '#22621A', P: '#9558B2', p: '#623A78' },
        grid: grid.map(row => row.join('')),
    };
}

