import { ArticleMetadata, CitationStyle, Author } from './types';

function formatAuthorVancouver(author: Author): string {
    const family = author.family;
    const initials = author.given
        .split(/[\s-]+/)
        .map((n) => n[0]?.toUpperCase() || '')
        .join('');
    return `${family} ${initials}`;
}

function formatAuthorApa(author: Author): string {
    const initials = author.given
        .split(/[\s-]+/)
        .map((n) => `${n[0]?.toUpperCase()}.`)
        .join(' ');
    return `${author.family}, ${initials}`;
}

function formatAuthorAma(author: Author): string {
    const initials = author.given
        .split(/[\s-]+/)
        .map((n) => n[0]?.toUpperCase() || '')
        .join('');
    return `${author.family} ${initials}`;
}

function formatAuthors(authors: Author[], style: CitationStyle): string {
    if (authors.length === 0) return '';

    const formatter =
        style === 'vancouver'
            ? formatAuthorVancouver
            : style === 'apa'
                ? formatAuthorApa
                : formatAuthorAma;

    if (style === 'vancouver') {
        if (authors.length > 6) {
            return authors.slice(0, 6).map(formatter).join(', ') + ', et al';
        }
        return authors.map(formatter).join(', ');
    }

    if (style === 'apa') {
        if (authors.length === 1) return formatter(authors[0]);
        if (authors.length === 2) return `${formatter(authors[0])}, & ${formatter(authors[1])}`;
        if (authors.length <= 20) {
            const all = authors.map(formatter);
            const last = all.pop();
            return `${all.join(', ')}, & ${last}`;
        }
        return authors.slice(0, 19).map(formatter).join(', ') + ', ... ' + formatter(authors[authors.length - 1]);
    }

    // AMA
    if (authors.length > 6) {
        return authors.slice(0, 3).map(formatter).join(', ') + ', et al';
    }
    return authors.map(formatter).join(', ');
}

export function formatCitation(meta: ArticleMetadata, style: CitationStyle): string {
    const authorStr = formatAuthors(meta.authors, style);
    const vol = meta.volume;
    const issue = meta.issue ? `(${meta.issue})` : '';
    const pages = meta.pages;

    if (style === 'vancouver') {
        let citation = `${authorStr}. ${meta.title}. ${meta.journal}. ${meta.year}`;
        if (vol) citation += `;${vol}`;
        if (issue) citation += issue;
        if (pages) citation += `:${pages}`;
        citation += '.';
        if (meta.doi) citation += ` doi:${meta.doi}`;
        return citation;
    }

    if (style === 'apa') {
        let citation = `${authorStr} (${meta.year}). ${meta.title}. *${meta.journal}*`;
        if (vol) citation += `, *${vol}*`;
        if (issue) citation += issue;
        if (pages) citation += `, ${pages}`;
        citation += '.';
        if (meta.doi) citation += ` https://doi.org/${meta.doi}`;
        return citation;
    }

    // AMA
    let citation = `${authorStr}. ${meta.title}. *${meta.journal}*. ${meta.year}`;
    if (vol) citation += `;${vol}`;
    if (issue) citation += issue;
    if (pages) citation += `:${pages}`;
    citation += '.';
    if (meta.doi) citation += ` doi:${meta.doi}`;
    return citation;
}
