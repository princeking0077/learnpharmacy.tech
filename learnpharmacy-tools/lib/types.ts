export type CitationStyle = 'vancouver' | 'apa' | 'ama';

export interface Author {
    given: string;
    family: string;
}

export interface ArticleMetadata {
    title: string;
    authors: Author[];
    journal: string;
    year: string;
    volume: string;
    issue: string;
    pages: string;
    doi: string;
    pmid: string;
    url: string;
}

export interface CitationResult {
    formatted: string;
    style: CitationStyle;
    metadata: ArticleMetadata;
}
