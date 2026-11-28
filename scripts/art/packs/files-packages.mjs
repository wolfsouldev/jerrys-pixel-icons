// Pack: Package manager and build manifest file icons.
import { pad, tile } from '../helpers/media.mjs';

export const pack = 'media-langs';

export const files = {
    pytest: {
        ...tile({ hi: '#8FD8F3', body: '#0A9EDC', shade: '#076B96', ink: '#FFFFFF', accent: '#FFD43B' }, [
            '+++++++++++.', '', '########....', '', '#####.......', '',
            '..........#.', '.........#..', '#.......#...', '.#.....#....', '..#...#.....', '...###......',
        ]),
        names: ['pytest.ini', 'conftest.py', 'tox.ini'], label: 'pytest', tags: ['python', 'testing', 'tox'],
    },
    composer: {
        ...tile({ hi: '#D2B48C', body: '#6B4A32', shade: '#3D2A1D', ink: '#F2E3D0', accent: '#E8A33D' }, pad(2, [
            '###########', '#....+....#', '###########', '.#...+...#.', '.#...+...#.', '.#...+...#.', '.#########.',
        ])),
        names: ['composer.json'], label: 'Composer', tags: ['php', 'package'],
    },
    gem: {
        ...tile({ hi: '#FF9AA8', body: '#CC342D', shade: '#7E1A1E', ink: '#FFFFFF', accent: '#FFC0C8' }, pad(2, [
            '..#######..', '.##+###+##.', '###########', '.####+####.', '..#######..', '...#####...',
            '....###....', '.....#.....',
        ])),
        extensions: ['gemspec'], names: ['gemfile', 'rakefile'], label: 'Ruby gem', tags: ['ruby', 'bundler', 'rake'],
    },
    cargo: {
        ...tile({ hi: '#F5C6A0', body: '#B7410E', shade: '#6B230A', ink: '#FFFFFF', accent: '#FFD2A8' }, pad(1, [
            '###########', '#.........#', '#.#.....#.#', '#..#...#..#', '#...#.#...#', '#....#....#',
            '#...#.#...#', '#..#...#..#', '#.#.....#.#', '#.........#', '###########',
        ])),
        names: ['cargo.toml'], label: 'Cargo', tags: ['rust', 'crate', 'package'],
    },
    gradle: {
        ...tile({ hi: '#5AA0B0', body: '#02303A', shade: '#011820', ink: '#9BE3F5', accent: '#1BA8CB' }, pad(2, [
            '.#####.', '##...##', '#......', '#..+++#', '#....##', '##...##', '.#####.',
        ].map(row => `..${row}...`.slice(0, 12).padEnd(12, '.')))),
        extensions: ['gradle'],
        names: ['build.gradle', 'settings.gradle', 'build.gradle.kts', 'settings.gradle.kts', 'gradle.properties'],
        languageIds: ['gradle'], label: 'Gradle', tags: ['java', 'kotlin', 'android', 'build'],
    },
    maven: {
        ...tile({ hi: '#F28CA0', body: '#C71A36', shade: '#7C0D20', ink: '#FFFFFF', accent: '#FFD1DA' }, pad(2, [
            '#.....#', '##...##', '#.#.#.#', '#..#..#', '#.....#', '#.....#', '#.....#', '+++++++',
        ].map(row => `..${row}...`.slice(0, 12).padEnd(12, '.')))),
        names: ['pom.xml'], label: 'Maven', tags: ['java', 'build', 'pom'],
    },
    requirements: {
        ...tile({ hi: '#8FB8E0', body: '#3776AB', shade: '#1F4A73', ink: '#FFD43B', accent: '#FFFFFF' }, pad(2, [
            '+.#####.+++', '', '+.###...+..', '', '+.######.++', '', '+.####..+++',
        ])),
        names: ['requirements.txt', 'requirements-dev.txt', 'pyproject.toml', 'pipfile'],
        languageIds: ['pip-requirements'], label: 'Dependencias Python', tags: ['python', 'pip', 'pyproject'],
    },
};
