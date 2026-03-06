import { NextRequest, NextResponse } from 'next/server';
import { fetchMetadataByPmid } from '@/lib/fetchMetadata';
import { formatCitation } from '@/lib/formatCitation';
import { CitationStyle } from '@/lib/types';

export async function POST(req: NextRequest) {
    try {
        const { pmid, style } = (await req.json()) as { pmid: string; style: CitationStyle };
        if (!pmid) return NextResponse.json({ error: 'PubMed ID is required' }, { status: 400 });

        const metadata = await fetchMetadataByPmid(pmid.trim());
        const formatted = formatCitation(metadata, style || 'vancouver');

        return NextResponse.json({ formatted, metadata });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Failed to fetch PMID' }, { status: 500 });
    }
}
