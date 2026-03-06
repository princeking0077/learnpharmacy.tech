import { ArticleMetadata, Author } from './types';

export async function fetchMetadataByDoi(doi: string): Promise<ArticleMetadata> {
    const res = await fetch(`https://api.crossref.org/works/${encodeURIComponent(doi)}`);
    if (!res.ok) throw new Error('DOI not found');
    const data = await res.json();
    const item = data.message;

    const authors: Author[] = (item.author || []).map((a: any) => ({
        given: a.given || '',
        family: a.family || '',
    }));

    const published = item['published-print'] || item['published-online'] || {};
    const dateParts = published['date-parts']?.[0] || [];

    return {
        title: Array.isArray(item.title) ? item.title[0] : item.title || '',
        authors,
        journal: (item['container-title'] || [])[0] || '',
        year: String(dateParts[0] || ''),
        volume: item.volume || '',
        issue: item.issue || '',
        pages: item.page || '',
        doi: item.DOI || doi,
        pmid: '',
        url: item.URL || `https://doi.org/${doi}`,
    };
}

export async function fetchMetadataByPmid(pmid: string): Promise<ArticleMetadata> {
    const url = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${pmid}&retmode=json`;
    const res = await fetch(url);
    if (!res.ok) throw new Error('PubMed ID not found');
    const data = await res.json();
    const article = data.result?.[pmid];
    if (!article) throw new Error('PubMed ID not found');

    const authors: Author[] = (article.authors || []).map((a: any) => {
        const parts = (a.name || '').split(' ');
        const family = parts[0] || '';
        const given = parts.slice(1).join(' ') || '';
        return { given, family };
    });

    const doiId = (article.articleids || []).find((id: any) => id.idtype === 'doi');

    return {
        title: article.title || '',
        authors,
        journal: article.fulljournalname || article.source || '',
        year: (article.pubdate || '').split(' ')[0] || '',
        volume: article.volume || '',
        issue: article.issue || '',
        pages: article.pages || '',
        doi: doiId?.value || '',
        pmid: pmid,
        url: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`,
    };
}
