export const normalize = value => String(value).normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

const packs = ['nestjs', 'dev-tools', 'extra-pack-1', 'essential-folders', 'tooling-ci', 'media-langs'];

/** Artwork for the current colour mode: icons with pale outlines ship a "-light" variant. */
export function iconSource(entry, open = false, light = typeof document !== 'undefined' && document.documentElement.dataset.theme === 'light') {
    if (entry.type === 'folder' && open) {
        return (light && entry.lightOpenIcon) || entry.openIcon;
    }
    return (light && entry.lightIcon) || entry.icon;
}

export function filterEntries(entries, { query = '', type = 'all', sort = 'name', pack = 'all' } = {}) {
    const words = normalize(query).trim().split(/\s+/).filter(Boolean);
    const selected = entries.filter(entry => {
        if (type !== 'all' && entry.type !== type) {
            return false;
        }
        if (pack !== 'all' && !entry.tags.includes(pack)) {
            return false;
        }
        const text = normalize([entry.label, entry.id, ...entry.tags, ...entry.names,
            ...entry.extensions.map(extension => `.${extension}`)].join(' '));
        return words.every(word => text.includes(word));
    });
    return selected.sort((a, b) => {
        const difference = b.names.length + b.extensions.length - a.names.length - a.extensions.length;
        if (sort === 'associations' && difference !== 0) {
            return difference;
        }
        const left = normalize(a.label);
        const right = normalize(b.label);
        return left < right ? -1 : left > right ? 1 : a.key < b.key ? -1 : a.key > b.key ? 1 : 0;
    });
}

export function stateFromParams(params) {
    return {
        query: params.get('q') ?? '',
        type: ['file', 'folder'].includes(params.get('type')) ? params.get('type') : 'all',
        pack: packs.includes(params.get('pack')) ? params.get('pack') : 'all',
        open: params.get('folders') === 'open',
        sort: params.get('sort') === 'associations' ? 'associations' : 'name',
    };
}

export function paramsFromState(state) {
    const params = new URLSearchParams();
    if (state.query.trim()) {
        params.set('q', state.query);
    }
    if (state.type !== 'all') {
        params.set('type', state.type);
    }
    if (packs.includes(state.pack)) {
        params.set('pack', state.pack);
    }
    if (state.open) {
        params.set('folders', 'open');
    }
    if (state.sort !== 'name') {
        params.set('sort', state.sort);
    }
    return params;
}

// These indexes are derived from the same catalog as the exported VS Code theme.
export function createIconResolver(entries) {
    const names = { file: new Map(), folder: new Map() };
    const extensions = new Map();
    const defaults = {};
    for (const entry of entries) {
        if (entry.isDefault) { defaults[entry.type] = entry; }
        for (const name of entry.names) { names[entry.type].set(name.toLowerCase(), entry); }
        for (const extension of entry.extensions) { extensions.set(extension.toLowerCase(), entry); }
    }

    return (input, { type = 'file', open = false } = {}) => {
        const parts = input.trim().replaceAll('\\', '/').replace(/\/+$/, '').split('/');
        const name = parts.at(-1);
        if (!name || name === '.' || name === '..' || !Object.hasOwn(names, type)) { return null; }
        const basename = name.toLowerCase();
        const parent = parts.at(-2)?.toLowerCase();
        const match = (lookup, key) => {
            const qualified = parent && `${parent}/${key}`;
            if (qualified && lookup.has(qualified)) { return [lookup.get(qualified), qualified]; }
            return [lookup.get(key), key];
        };

        let [entry, alias] = match(names[type], basename);
        let rule = 'name';
        if (!entry && type === 'file' && name.length <= 255) {
            rule = 'extension';
            const segments = basename.split('.');
            for (let index = 1; index < segments.length && !entry; index++) {
                [entry, alias] = match(extensions, segments.slice(index).join('.'));
            }
        }
        if (!entry) {
            entry = defaults[type];
            rule = 'default';
            alias = null;
        }
        const expanded = type === 'folder' && open;
        return { entry, name, rule, alias, icon: expanded ? entry.openIcon : entry.icon, id: expanded ? entry.openId : entry.id };
    };
}
