// Pack: Data, media, binary and certificate file icons.
import { compose, letter, pad, tile } from '../helpers/media.mjs';

export const pack = 'media-langs';

export const files = {
    gif: {
        ...tile({ hi: '#FFB8DD', body: '#E8559A', shade: '#A12B6B', ink: '#FFFFFF', accent: '#FFE066' },
            pad(2, [...compose([letter('G'), letter('I'), letter('F')]), '', '+.+.+.+.+.+', '+++++++++++'])),
        extensions: ['gif'], label: 'GIF animado', tags: ['imagen', 'animation', 'image'],
    },
    csv: {
        ...tile({ hi: '#B9F6CA', body: '#43A047', shade: '#2E7D32', ink: '#FFFFFF', accent: '#FFF59D' }, pad(1, [
            '############', '#+++#+++#++#', '############', '#...#...#..#', '############',
            '#...#...#..#', '############', '#...#...#..#', '############',
        ])),
        extensions: ['csv', 'tsv'], languageIds: ['csv'], label: 'CSV / TSV', tags: ['datos', 'table', 'spreadsheet'],
    },
    log: {
        ...tile({ hi: '#D0D7DE', body: '#6E7681', shade: '#3D444D', ink: '#F0F6FC', accent: '#7EE787' }, pad(2, [
            '+++.######..', '+++.####....', '', '+++.#######.', '+++.###.....', '', '+++.#####...', '+++.########',
        ])),
        extensions: ['log'], languageIds: ['log'], label: 'Registro', tags: ['logs', 'output', 'registro'],
    },
    mdx: {
        ...tile({ hi: '#FFE08A', body: '#F9AC00', shade: '#B87800', ink: '#1F1F1F', accent: '#FFFFFF' }, pad(3, [
            '#...#.......', '##.##...#.#.', '#.#.#....#..', '#...#...#.#.', '#...#.......', '', '++++++++++++',
        ])),
        extensions: ['mdx'], languageIds: ['mdx'], label: 'MDX', tags: ['markdown', 'jsx', 'docs'],
    },
    proto: {
        ...tile({ hi: '#A8C7FA', body: '#4285F4', shade: '#1A56B0', ink: '#FFFFFF', accent: '#FBBC04' }, pad(3, [
            '..###..###..', '.#........#.', '.#...++...#.', '#....++....#', '.#...++...#.', '.#........#.', '..###..###..',
        ])),
        extensions: ['proto'], languageIds: ['proto3', 'proto'], label: 'Protocol Buffers', tags: ['protobuf', 'grpc', 'schema'],
    },
    sqlite: {
        ...tile({ hi: '#9AD1F5', body: '#0F80CC', shade: '#044A7A', ink: '#FFFFFF', accent: '#7FD4FF' }, pad(1, [
            '..++++++..', '.++++++++.', '.########.', '.########.', '..........', '.########.', '.########.',
            '..........', '.########.', '.########.', '..######..',
        ])),
        extensions: ['sqlite', 'sqlite3', 'db3', 'mdb'], label: 'Base de datos SQLite', tags: ['database', 'db', 'sql'],
    },
    binary: {
        ...tile({ hi: '#C0C6CC', body: '#5B6570', shade: '#343B44', ink: '#FFFFFF', accent: '#7EE0A0' }, pad(1, [
            ...compose([letter('0'), letter('1'), letter('0')]), '',
            ...compose([letter('1', { ch: '+' }), letter('0', { ch: '+' }), letter('1', { ch: '+' })]),
        ])),
        extensions: ['exe', 'dll', 'so', 'bin', 'dat', 'o', 'a'], label: 'Binario', tags: ['executable', 'library', 'ejecutable'],
    },
    cert: {
        ...tile({ hi: '#FFE9A3', body: '#F2C14E', shade: '#B8860B', ink: '#4A3200', accent: '#C0392B' }, pad(4, [
            '.####.......', '##..##......', '#....#######', '##..##..#.#.', '.####...#.#.',
        ])),
        extensions: ['pem', 'crt', 'cer', 'key', 'pfx', 'csr'], label: 'Certificado / clave', tags: ['ssl', 'tls', 'key', 'security'],
    },
    glb: {
        ...tile({ hi: '#C9D6FF', body: '#6C7AE0', shade: '#3A44A0', ink: '#FFFFFF', accent: '#FFD166' }, pad(1, [
            '...########.', '..#......##.', '.#......#.#.', '########..#.', '#++++++#..#.', '#++++++#..#.',
            '#++++++#..#.', '#++++++#..#.', '#++++++#.#..', '#++++++##...', '########....',
        ])),
        extensions: ['glb', 'gltf', 'obj', 'fbx', 'stl'], label: 'Modelo 3D', tags: ['3d', 'mesh', 'model'],
    },
    json5: {
        ...tile({ hi: '#D9C9F7', body: '#7B57C9', shade: '#4A2F8F', ink: '#FFFFFF', accent: '#FFE066' }, pad(2,
            compose([letter('BL'), letter('5', { dy: 1, ch: '+' }), letter('BR')]))),
        extensions: ['json5'], languageIds: ['json5'], label: 'JSON5', tags: ['json', 'config'],
    },
};
