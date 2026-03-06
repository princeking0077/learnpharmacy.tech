import { NextRequest, NextResponse } from 'next/server';
import { fetchMetadataByDoi } from '@/lib/fetchMetadata';
import { formatCitation } from '@/lib/formatCitation';
import { CitationStyle } from '@/lib/types';

export async function POST(req: NextRequest) {
    try {
        const { doi, style } = (await req.json()) as { doi: string; style: CitationStyle };
        if (!doi) return NextResponse.json({ error: 'DOI is required' }, { status: 400 });

        const metadata = await fetchMetadataByDoi(doi.trim());
        const formatted = formatCitation(metadata, style || 'vancouver');

        return NextResponse.json({ formatted, metadata });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Failed to fetch DOI' }, { status: 500 });
    }
}
