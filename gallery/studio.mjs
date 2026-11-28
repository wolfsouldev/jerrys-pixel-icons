import { createIconResolver, iconSource } from './model.mjs';

const $ = selector => document.querySelector(selector);
const issueTemplate = 'https://github.com/wolfsouldev/jerrys-pixel-icons/issues/new?template=icon-request.yml';

export const projects = {
    frontend: [
        ['src', [['components', ['App.tsx', 'Button.tsx']], 'main.tsx', 'styles.css']],
        ['public', ['favicon.ico']], 'package.json', 'biome.jsonc',
    ],
    python: [
        ['src', ['main.py']], ['tests', ['test_main.py']], 'pyproject.toml', 'uv.lock', 'ruff.toml', 'justfile',
    ],
    nestjs: [
        ['src', [
            ['users', ['users.module.ts', 'users.controller.ts', 'users.service.ts', 'users.resolver.ts', 'users.repository.ts',
                ['dto', ['create-user.dto.ts']], ['entities', ['user.entity.ts']]]],
            ['auth', ['auth.guard.ts', 'jwt.strategy.ts', 'auth.provider.ts', 'current-user.decorator.ts']],
            ['common', ['logging.middleware.ts', 'transform.interceptor.ts', 'http-exception.filter.ts', 'validation.pipe.ts']],
            ['events', ['events.gateway.ts']],
            'app.module.ts', 'app.controller.ts', 'app.service.ts', 'main.ts',
        ]],
        ['test', ['app.e2e-spec.ts', 'jest-e2e.json']],
        'nest-cli.json', 'package.json', 'tsconfig.json',
    ],
    tooling: [
        ['.github', ['CODEOWNERS', 'dependabot.yml']], ['.husky', ['pre-commit']], ['.storybook', ['main.ts']],
        ['coverage', ['lcov.info']], ['dist', ['index.js']], ['tests', ['app.test.ts']],
        'jest.config.ts', 'webpack.config.js', 'Makefile', '.editorconfig', 'compose.yml', 'package-lock.json',
    ],
    media: [
        ['images', ['logo.png', 'banner.gif']], ['fonts', ['inter.woff2']], ['audio', ['intro.wav']], ['video', ['demo.mov']],
        ['logs', ['debug.log']], ['migrations', ['001_init.sql']], ['vendor', ['lib.so']],
        'data.csv', 'schema.proto', 'app.sqlite', 'main.ex', 'Main.hs', 'flake.nix', 'module.wasm', 'Cargo.toml',
    ],
    infra: [
        ['.devcontainer', ['devcontainer.json', 'Dockerfile']],
        ['.github', ['renovate.json']], 'main.tf', 'kustomization.yaml', 'docker-compose.yml',
    ],
};

export const news = [
    {
        id: 'v0-5', kind: 'Última novedad', title: 'Más de 90 iconos nuevos y listos para el tema claro',
        summary: 'Carpetas esenciales, herramientas y CI, lenguajes y medios, icono de raíz del proyecto y arte con contorno oscuro para los temas claros.',
        added: ['folder/root', 'folder/dist', 'folder/github', 'folder/guards', 'folder/images', 'folder/docker_dir', 'file/jest', 'file/cypress', 'file/webpack', 'file/github-actions', 'file/dependabot', 'file/makefile', 'file/gif', 'file/csv', 'file/proto', 'file/elixir', 'file/wasm', 'file/cargo'],
    },
    { id: 'essential-folders', title: 'Carpetas esenciales', added: ['folder/root', 'folder/dist', 'folder/coverage', 'folder/tests', 'folder/mocks', 'folder/github', 'folder/husky_dir', 'folder/storybook_dir', 'folder/modules', 'folder/guards', 'folder/pipes', 'folder/migrations', 'folder/images', 'folder/logs', 'folder/vendor', 'folder/packages', 'folder/docker_dir', 'folder/k8s', 'folder/auth'] },
    { id: 'tooling-ci', title: 'Herramientas y CI', added: ['file/jest', 'file/cypress', 'file/storybook', 'file/webpack', 'file/rollup', 'file/babel', 'file/turbo', 'file/nx', 'file/github-actions', 'file/gitlab', 'file/jenkins', 'file/dependabot', 'file/codeowners', 'file/firebase', 'file/nginx', 'file/makefile', 'file/editorconfig', 'file/docker-compose', 'file/lock'] },
    { id: 'media-langs', title: 'Lenguajes y medios', added: ['file/gif', 'file/csv', 'file/log', 'file/mdx', 'file/proto', 'file/sqlite', 'file/cert', 'file/elixir', 'file/haskell', 'file/clojure', 'file/julia', 'file/nix', 'file/wasm', 'file/cargo', 'file/gradle', 'file/maven', 'file/glb'] },
    { id: 'light-theme', kind: 'Nueva variante clara', title: 'Listos para el tema claro', updated: ['file/yaml', 'file/xml', 'file/txt', 'file/img', 'file/js', 'file/go', 'file/pdf', 'file/astro'] },
    { id: 'dev-tools', title: 'Herramientas de desarrollo', added: ['file/biome', 'file/ruff', 'file/uv', 'file/just', 'file/devcontainer', 'folder/devcontainer_dir', 'file/renovate'] },
    { id: 'art-refresh', title: 'Un retoque para los clásicos', updated: ['file/astro', 'file/css', 'file/docker', 'file/git', 'file/go', 'file/js'] },
];

export const iconFragment = entry => `#icon-${encodeURIComponent(entry.key)}`;

function element(tag, className, value) {
    const node = document.createElement(tag);
    if (className) { node.className = className; }
    if (value !== undefined) { node.textContent = value; }
    return node;
}

function image(source, size) {
    const img = element('img');
    img.alt = '';
    img.width = img.height = size;
    img.src = source;
    return img;
}

let onTheme;
if (typeof document !== 'undefined') { document.addEventListener('themechange', () => onTheme?.()); }

export function mountStudio(entries, openDetail) {
    const resolveIcon = createIconResolver(entries);
    const lookup = $('#lookup');
    const path = $('#lookup-path');
    const type = $('#lookup-type');
    const open = $('#lookup-open');
    const request = $('#lookup-request');
    const lookupDetail = $('#lookup-detail');
    const selector = $('#sample-project');
    let result;

    function renderLookup() {
        const folder = type.value === 'folder';
        $('#lookup-open-label').hidden = !folder;
        result = resolveIcon(path.value, { type: type.value, open: open.checked });
        $('#lookup-result').hidden = !result;
        if (!result) {
            $('#lookup-status').textContent = 'Introduce un nombre de archivo o carpeta.';
            return;
        }
        $('#lookup-image').src = iconSource(result.entry, type.value === 'folder' && open.checked);
        $('#lookup-name').textContent = result.entry.label;
        const reason = result.rule === 'name'
            ? `Nombre exacto: ${result.alias}`
            : result.rule === 'extension' ? `Extensión: ${result.alias.includes('/') ? '' : '.'}${result.alias}`
                : 'Sin coincidencia específica en el tema';
        $('#lookup-status').textContent = `${reason} · ID: ${result.id}`;
        request.hidden = result.rule !== 'default';
        // Do not forward a pasted path (only the basename, when the user clicks).
        request.href = `${issueTemplate}&title=${encodeURIComponent(`[Icono]: ${result.name}`)}`;
    }

    function renderTree(nodes, parent = '', depth = 0) {
        const list = element('ul', 'sample-list');
        for (const node of nodes) {
            const item = element('li');
            const folder = Array.isArray(node);
            const name = folder ? node[0] : node;
            const resource = parent ? `${parent}/${name}` : name;
            const options = { type: folder ? 'folder' : 'file' };
            const entry = resolveIcon(resource, options);
            const row = element(folder ? 'summary' : 'div', 'sample-row');
            const icon = image(iconSource(entry.entry), 16);
            row.append(element('span', 'sample-chevron'), icon, element('span', 'sample-name', name));
            if (folder) {
                const details = element('details');
                details.open = depth === 0;
                function setIcon() { icon.src = iconSource(entry.entry, details.open); }
                setIcon();
                details.addEventListener('toggle', setIcon);
                details.append(row, renderTree(node[1], resource, depth + 1));
                item.append(details);
            } else {
                item.append(row);
            }
            list.append(item);
        }
        return list;
    }

    function renderProject() {
        $('#sample-tree').replaceChildren(renderTree(projects[selector.value]));
    }

    function renderNews() {
        const index = new Map(entries.map(entry => [entry.key, entry]));
        const newPacks = new Set(['essential-folders', 'tooling-ci', 'media-langs']);

        function renderGroup(group, featured = false) {
            const article = element('article', featured ? 'news-group news-featured' : 'news-group');
            article.append(element('p', 'news-kind', group.kind ?? (group.added ? 'Nuevos iconos' : 'Rediseñados en v0.4.0')));
            article.append(element('h3', '', group.title));
            if (group.summary) { article.append(element('p', 'news-summary', group.summary)); }
            const list = element('ul', 'news-icons');
            for (const key of group.added ?? group.updated) {
                const entry = index.get(key);
                if (!entry) { continue; }
                const item = element('li');
                const label = entry.type === 'folder' && !featured ? `${entry.label} (carpeta)` : entry.label;
                const link = element('a', 'news-icon');
                link.href = iconFragment(entry);
                link.title = entry.type === 'folder' ? `${entry.label} (carpeta)` : entry.label;
                link.append(image(iconSource(entry), featured ? 32 : 24), element('span', '', label));
                link.addEventListener('click', event => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) { return; }
                    event.preventDefault();
                    if (location.hash !== link.hash) { history.pushState(null, '', link.hash); }
                    openDetail(entry, false, true);
                });
                item.append(link);
                list.append(item);
            }
            article.append(list);
            return article;
        }

        const [latest, ...older] = news;
        const featured = renderGroup(latest, true);
        const stats = element('ul', 'news-stats');
        const added = entries.filter(entry => entry.tags.some(tag => newPacks.has(tag))).length;
        for (const text of [`${added} iconos nuevos`, '3 paquetes', 'Tema claro', 'Carpeta raíz']) {
            stats.append(element('li', '', text));
        }
        featured.insertBefore(stats, featured.querySelector('.news-icons'));

        // The history keeps every announcement, newest first, one tap away.
        const historyBox = element('details', 'news-history');
        const summary = element('summary', '', 'Historial de novedades');
        summary.append(element('span', 'news-count', String(news.length)));
        historyBox.append(summary, element('div', 'news-list'));
        historyBox.lastElementChild.append(...[latest, ...older].map(group => renderGroup(group)));
        $('#news-list').replaceChildren(featured, historyBox);
    }

    // Replacing handlers is safe when retrying a failed data load.
    lookup.onsubmit = event => { event.preventDefault(); renderLookup(); };
    path.oninput = renderLookup;
    type.onchange = open.onchange = renderLookup;
    lookupDetail.onclick = () => {
        if (result) { openDetail(result.entry, type.value === 'folder' && open.checked); }
    };
    selector.onchange = renderProject;
    onTheme = () => { renderLookup(); renderProject(); renderNews(); };
    renderLookup();
    renderProject();
    renderNews();
    $('#studio').hidden = $('#news').hidden = false;
}
