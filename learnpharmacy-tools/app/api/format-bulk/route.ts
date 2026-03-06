import { NextRequest, NextResponse } from 'next/server';
import { fetchMetadataByDoi } from '@/lib/fetchMetadata';
import { fetchMetadataByPmid } from '@/lib/fetchMetadata';
import { formatCitation } from '@/lib/formatCitation';
import { CitationStyle } from '@/lib/types';

interface BulkItem {
    id: string;
    type: 'doi' | 'pmid';
}

export async function POST(req: NextRequest) {
    try {
        const { items, style } = (await req.json()) as { items: BulkItem[]; style: CitationStyle };

        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json({ error: 'Items array is required' }, { status: 400 });
        }

        if (items.length > 50) {
            return NextResponse.json({ error: 'Maximum 50 items per request' }, { status: 400 });
        }

        const results = await Promise.allSettled(
            items.map(async (item) => {
                const metadata =
                    item.type === 'doi'
                        ? await fetchMetadataByDoi(item.id.trim())
                        : await fetchMetadataByPmid(item.id.trim());
                const formatted = formatCitation(metadata, style || 'vancouver');
                return { id: item.id, formatted, metadata };
            })
        );

        const citations = results.map((result, i) => {
            if (result.status === 'fulfilled') {
                return { success: true, ...result.value };
            }
            return { success: false, id: items[i].id, error: (result.reason as Error).message };
        });

        return NextResponse.json({ citations });
    } catch (err: any) {
        return NextResponse.json({ error: err.message || 'Bulk format failed' }, { status: 500 });
    }
}
