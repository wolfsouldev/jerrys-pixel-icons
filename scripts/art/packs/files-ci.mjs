// Pack: CI/CD pipelines, ownership and container composition files.
import { tile, WHITE } from '../helpers/tooling.mjs';

export const pack = 'tooling-ci';

export const files = {
    'github-actions': {
        ...tile({ hi: '#6DB0FF', body: '#2F6FE0', shade: '#1A3F8C', ink: WHITE, accent: '#BBD6FF' }, [
            '#.........',
            '###.......',
            '#####.....',
            '#######...',
            '#########.',
            '#######...',
            '#####..+++',
            '###....+++',
            '#......+++',
        ]),
        names: ['action.yml', 'action.yaml'],
        label: 'GitHub Actions',
        tags: ['ci', 'cd', 'workflow', 'github'],
    },
    gitlab: {
        ...tile({ hi: '#FFA16C', body: '#FC6D26', shade: '#B03F0A', ink: WHITE, accent: '#E24329' }, [
            '#........#',
            '##......##',
            '###....###',
            '####++####',
            '#########.',
            '.#######..',
            '..#####...',
            '...###....',
        ]),
        names: ['.gitlab-ci.yml'],
        label: 'GitLab CI',
        tags: ['ci', 'cd', 'pipeline'],
    },
    jenkins: {
        ...tile({ hi: '#F27C77', body: '#D33833', shade: '#8A1B17', ink: WHITE, accent: '#2B1D12' }, [
            '..######..',
            '.########.',
            '.#+####+#.',
            '.########.',
            '..######..',
            '..........',
            '###+##+###',
            '###+##+###',
        ]),
        names: ['jenkinsfile'],
        label: 'Jenkins',
        tags: ['ci', 'cd', 'pipeline'],
    },
    dependabot: {
        ...tile({ hi: '#6CB6FF', body: '#1F6FEB', shade: '#12408C', ink: WHITE, accent: '#0B1F4A' }, [
            '....##....',
            '....##....',
            '.########.',
            '##########',
            '##+####+##',
            '##########',
            '##########',
            '.########.',
        ]),
        names: ['dependabot.yml', 'dependabot.yaml'],
        label: 'Dependabot',
        tags: ['dependencies', 'updates', 'github'],
    },
    codeowners: {
        ...tile({ hi: '#B79CE0', body: '#7A5BB8', shade: '#4A3478', ink: WHITE, accent: '#E3D6F7' }, [
            '..####..',
            '.######.',
            '.######.',
            '..####..',
            '........',
            '########',
            '########',
            '########',
        ]),
        names: ['codeowners'],
        label: 'CODEOWNERS',
        tags: ['github', 'owners', 'review'],
    },
    'docker-compose': {
        ...tile({ hi: '#7CC4F7', body: '#2496ED', shade: '#135A94', ink: WHITE, accent: '#0B2F4D' }, [
            '..###.###..',
            '..#+#.#+#..',
            '..###.###..',
            '###.###.###',
            '#+#.#+#.#+#',
            '###.###.###',
        ]),
        names: ['compose.yml', 'compose.yaml', 'docker-compose.yml', 'docker-compose.yaml'],
        label: 'Docker Compose',
        tags: ['docker', 'containers', 'compose'],
    },
};
