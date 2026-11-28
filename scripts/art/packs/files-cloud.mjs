// Pack: Cloud, hosting and server configuration files, plus lock files.
import { tile, WHITE } from '../helpers/tooling.mjs';

export const pack = 'tooling-ci';

export const files = {
    vercel: {
        ...tile({ hi: '#6B6B6B', body: '#111111', shade: '#000000', ink: WHITE, accent: WHITE }, [
            '....##....',
            '...####...',
            '..######..',
            '.########.',
            '##########',
        ]),
        names: ['vercel.json', '.vercelignore'],
        label: 'Vercel',
        tags: ['deploy', 'hosting'],
    },
    netlify: {
        ...tile({ hi: '#6FE8DE', body: '#00B3A6', shade: '#006E66', ink: WHITE, accent: '#0A3D3A' }, [
            '...##...',
            '..####..',
            '.##++##.',
            '###++###',
            '.##++##.',
            '..####..',
            '...##...',
        ]),
        names: ['netlify.toml'],
        label: 'Netlify',
        tags: ['deploy', 'hosting'],
    },
    firebase: {
        ...tile({ hi: '#FFD866', body: '#FFA000', shade: '#B36B00', ink: '#DD2C00', accent: '#FFF3C4' }, [
            '....##....',
            '...###....',
            '..#####...',
            '.#######..',
            '.###+###..',
            '########..',
            '#####+###.',
            '.########.',
            '..######..',
        ]),
        names: ['firebase.json', '.firebaserc'],
        label: 'Firebase',
        tags: ['google', 'backend', 'hosting'],
    },
    aws: {
        ...tile({ hi: '#556070', body: '#232F3E', shade: '#0F151C', ink: '#FF9900', accent: WHITE }, [
            '.+++..+++.',
            '+...++...+',
            '+........+',
            '+...++...+',
            '.+++..+++.',
            '..........',
            '.#######..',
            '........##',
            '.......###',
        ]),
        names: ['buildspec.yml', 'serverless.yml', 'serverless.yaml', 'cdk.json', 'samconfig.toml'],
        label: 'AWS',
        tags: ['amazon', 'cloud', 'serverless', 'cdk'],
    },
    nginx: {
        ...tile({ hi: '#4FCB7B', body: '#009639', shade: '#005E23', ink: WHITE, accent: '#BDEBCB' }, [
            '..####..',
            '.######.',
            '##+##+##',
            '##+++###',
            '##+##+##',
            '.######.',
            '..####..',
        ]),
        names: ['nginx.conf'],
        label: 'Nginx',
        tags: ['server', 'proxy', 'config'],
    },
    lock: {
        ...tile({ hi: '#C5CCD3', body: '#8B949E', shade: '#505860', ink: '#2D3238', accent: WHITE }, [
            '..####..',
            '.##..##.',
            '.#....#.',
            '########',
            '########',
            '###++###',
            '###++###',
            '########',
        ]),
        extensions: ['lock'],
        names: ['cargo.lock', 'composer.lock', 'gemfile.lock', 'poetry.lock'],
        label: 'Archivo de bloqueo',
        tags: ['lockfile', 'dependencies'],
    },
};
