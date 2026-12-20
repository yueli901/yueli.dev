import type { ListingItem, DetailItem } from "../types";

function formatDate(dateValue: string | Date | undefined): string | undefined {
    if (!dateValue) return undefined;
    const date = typeof dateValue === 'string' ? new Date(dateValue) : dateValue;
    if (isNaN(date.getTime())) return undefined;
    return date.toLocaleDateString('en-GB', { year: 'numeric', month: 'long', timeZone: 'UTC' });
}

export function getListingItem(entry: any, collection?: string): ListingItem {
    const d = entry.data;
    const kind = collection || entry.collection;
    const externalLabel = d.external_url?.includes('github.com') ? 'Repository'
        : d.external_url?.startsWith('/labs/') ? 'Open demo'
        : kind === 'publications' ? (d.status === 'preprint' ? 'Preprint' : 'Paper')
        : kind === 'datasets' ? 'Data source'
        : kind === 'talks' ? 'View presentation'
        : 'Visit website';
    
    return {
        title: d.title,
        description: d.description,
        date: formatDate(d.date),
        authors: d.author,
        extraInput: d.journal || d.event || d.institution || d.provider,
        tags: d.tags || [],
        externalUrl: d.external_url,
        externalLabel,
        image: d.image,
    };
}

export function getDetailItem(entry: any, collection: string): DetailItem {
    const listing = getListingItem(entry, collection);
    
    return {
        ...listing,
        backHref: collection === 'posts' ? '/posts' : `/${collection}`,
    };
}
