// Pack: Code quality, hooks and editor configuration files.
import { tile, WHITE } from '../helpers/tooling.mjs';

export const pack = 'tooling-ci';

export const files = {
    husky: {
        ...tile({ hi: '#C9A27E', body: '#8B6B4A', shade: '#573F29', ink: '#2B1D12', accent: WHITE }, [
            '##......##',
            '###....###',
            '####++####',
            '#+##++##+#',
            '#+#####+##',
            '.########.',
            '..##..##..',
            '...####...',
        ]),
        names: ['.huskyrc'],
        label: 'Husky',
        tags: ['git hooks', 'hooks'],
    },
    stylelint: {
        ...tile({ hi: '#6C7A86', body: '#263238', shade: '#10171A', ink: WHITE, accent: '#6E9EF0' }, [
            '.######.',
            '########',
            '##++++##',
            '##+##+##',
            '##+##+##',
            '.##++##.',
            '..####..',
            '...##...',
        ]),
        names: ['.stylelintrc', 'stylelint.config.js', '.stylelintignore'],
        label: 'Stylelint',
        tags: ['lint', 'css'],
    },
    postcss: {
        ...tile({ hi: '#F07A55', body: '#DD3A0A', shade: '#8E2403', ink: WHITE, accent: '#FFC9B5' }, [
            '..####..',
            '.######.',
            '##++++##',
            '##+##+##',
            '##+##+##',
            '##++++##',
            '.######.',
            '..####..',
        ]),
        names: ['postcss.config.js', 'postcss.config.cjs', 'postcss.config.mjs', '.postcssrc'],
        label: 'PostCSS',
        tags: ['css', 'plugins'],
    },
    commitlint: {
        ...tile({ hi: '#6FE0B5', body: '#1FAF84', shade: '#0E6B50', ink: WHITE, accent: '#0E3D2E' }, [
            '...##...',
            '...##...',
            '.######.',
            '########',
            '########',
            '.######.',
            '...##...',
            '...##...',
        ]),
        names: ['commitlint.config.js', 'commitlint.config.ts', '.commitlintrc'],
        label: 'Commitlint',
        tags: ['git', 'commits', 'lint'],
    },
    editorconfig: {
        ...tile({ hi: '#FFFFFF', body: '#E4E8EC', shade: '#9AA4AD', ink: '#2B2F33', accent: '#E8503A' }, [
            '#######.....',
            '.........+..',
            '..#########.',
            '.........+..',
            '#######.....',
        ]),
        names: ['.editorconfig'],
        label: 'EditorConfig',
        tags: ['config', 'style', 'format'],
    },
    makefile: {
        ...tile({ hi: '#B3BFC4', body: '#6D8086', shade: '#3F4E53', ink: WHITE, accent: '#22292C' }, [
            '...##...',
            '.######.',
            '###..###',
            '##....##',
            '##....##',
            '###..###',
            '.######.',
            '...##...',
        ]),
        names: ['makefile', 'gnumakefile'],
        extensions: ['mk'],
        label: 'Makefile',
        tags: ['make', 'build'],
    },
};
