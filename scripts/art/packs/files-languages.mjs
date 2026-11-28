// Pack: Less common programming language file icons.
import { compose, letter, pad, tile, julia } from '../helpers/media.mjs';

export const pack = 'media-langs';

export const files = {
    tex: {
        ...tile({ hi: '#9FE0DC', body: '#1A9A9A', shade: '#0B5E5E', ink: '#FFFFFF', accent: '#FFE08A' }, pad(3,
            compose([letter('T'), letter('E', { dy: 1 }), letter('X')]))),
        extensions: ['tex', 'sty', 'bib'], languageIds: ['latex', 'tex'], label: 'LaTeX', tags: ['bibtex', 'document'],
    },
    elixir: {
        ...tile({ hi: '#D5B8F5', body: '#6E4A7E', shade: '#3F2A4A', ink: '#FFFFFF', accent: '#C9A7E8' }, pad(1, [
            '.....#.....', '....###....', '....###....', '...#####...', '..#######..', '.#########.',
            '.##+######.', '.##+######.', '.#########.', '..#######..', '...#####...',
        ])),
        extensions: ['ex', 'exs'], languageIds: ['elixir'], label: 'Elixir', tags: ['erlang', 'phoenix'],
    },
    haskell: {
        ...tile({ hi: '#B9A6D8', body: '#5D4F85', shade: '#3A2F5A', ink: '#FFFFFF', accent: '#C9A0DC' }, pad(2, [
            '##.......', '.##......', '..##.....', '..###....', '.##.##...', '.##..##..', '##....##.', '#......##',
        ].map(row => `.${row}..`))),
        extensions: ['hs', 'lhs'], languageIds: ['haskell'], label: 'Haskell', tags: ['lambda', 'functional'],
    },
    clojure: {
        ...tile({ hi: '#B4E48A', body: '#63B132', shade: '#3A7A14', ink: '#FFFFFF', accent: '#5881D8' }, pad(2, [
            '..#####.....', '.##...##....', '##..........', '##...++.....', '##...++.....', '##..........',
            '.##...##....', '..#####.....',
        ])),
        extensions: ['clj', 'cljs', 'cljc', 'edn'], languageIds: ['clojure'], label: 'Clojure', tags: ['lisp', 'jvm'],
    },
    julia: {
        ...julia(),
        extensions: ['jl'], languageIds: ['julia'], label: 'Julia', tags: ['scientific', 'language'],
    },
    perl: {
        ...tile({ hi: '#8A94D6', body: '#39457E', shade: '#1D2548', ink: '#FFFFFF', accent: '#FFD24D' }, pad(2, [
            '....+.......', '...####.....'.replace('...####', '...####'), '..#.#......', '...###.....',
            '....#.#....', '..####.....', '....+......',
        ].map(row => row.padEnd(12, '.')))),
        extensions: ['pl', 'pm'], languageIds: ['perl'], label: 'Perl', tags: ['script', 'language'],
    },
    nix: {
        ...tile({ hi: '#A9C4F0', body: '#5277C3', shade: '#2E4A8C', ink: '#FFFFFF', accent: '#7EBAE4' }, pad(1, [
            '#...#...#', '.#..#..#.', '..#.#.#..', '...#+#...', '####+####', '...#+#...',
            '..#.#.#..', '.#..#..#.', '#...#...#',
        ].map(row => `.${row}..`))),
        extensions: ['nix'], label: 'Nix', tags: ['nixos', 'package', 'flake'],
    },
    wasm: {
        ...tile({ hi: '#B3A7FF', body: '#654FF0', shade: '#3A2BA8', ink: '#FFFFFF', accent: '#FFFFFF' }, pad(3,
            compose([letter('W'), letter('A')]))),
        extensions: ['wasm', 'wat'], languageIds: ['wasm'], label: 'WebAssembly', tags: ['wat', 'binary'],
    },
    vim: {
        ...tile({ hi: '#7BE08F', body: '#019733', shade: '#016B24', ink: '#FFFFFF', accent: '#FFFFFF' }, pad(2, [
            '##.....##', '.##...##.', '.##...##.', '..##.##..', '..##.##..', '...###...', '....#....',
        ].map(row => `.${row}..`))),
        extensions: ['vim', 'vimrc'], names: ['.vimrc', 'vimrc'], languageIds: ['viml'], label: 'Vim', tags: ['editor', 'viml', 'neovim'],
    },
};
