'use client';

import { useState } from 'react';
import { CitationStyle } from '@/lib/types';
import CopyButton from '@/components/ui/CopyButton';

interface BulkTabProps {
    style: CitationStyle;
}

interface BulkResult {
    success: boolean;
    id: string;
    formatted?: string;
    error?: string;
}

export default function BulkTab({ style }: BulkTabProps) {
    const [input, setInput] = useState('');
    const [results, setResults] = useState<BulkResult[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;

        setLoading(true);
        setError('');
        setResults([]);

        const lines = input
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean);

        if (lines.length > 50) {
            setError('Maximum 50 items per request');
            setLoading(false);
            return;
        }

        const items = lines.map((line) => {
            const isDoi = line.startsWith('10.') || line.toLowerCase().includes('doi');
            return { id: line, type: isDoi ? 'doi' as const : 'pmid' as const };
        });

        try {
            const res = await fetch('/api/format-bulk', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ items, style }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Bulk request failed');
            setResults(data.citations);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const allCitations = results
        .filter((r) => r.success && r.formatted)
        .map((r, i) => `${i + 1}. ${r.formatted}`)
        .join('\n');

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="bulk" className="block text-sm font-medium text-gray-700 mb-1">
                        Enter DOIs or PubMed IDs (one per line, max 50)
                    </label>
                    <textarea
                        id="bulk"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        rows={6}
                        placeholder={"10.1016/j.phrs.2021.105904\n34567890\n10.1038/s41586-021-03819-2"}
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-shadow resize-y"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !input.trim()}
                    className="px-6 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? 'Generating...' : 'Generate All Citations'}
                </button>
            </form>

            {error && (
                <div className="mt-4 p-4 bg-red-50 rounded-xl border border-red-200 text-red-700 text-sm">
                    {error}
                </div>
            )}

            {results.length > 0 && (
                <div className="mt-6 space-y-3">
                    <div className="flex items-center justify-between">
                        <h3 className="text-sm font-semibold text-gray-700">
                            Results ({results.filter((r) => r.success).length}/{results.length} successful)
                        </h3>
                        {allCitations && <CopyButton text={allCitations} />}
                    </div>
                    {results.map((result, i) => (
                        <div
                            key={i}
                            className={`p-3 rounded-xl border text-sm ${
                                result.success
                                    ? 'bg-gray-50 border-gray-200 text-gray-800'
                                    : 'bg-red-50 border-red-200 text-red-700'
                            }`}
                        >
                            {result.success ? (
                                <div className="flex justify-between items-start gap-2">
                                    <span>{i + 1}. {result.formatted}</span>
                                    <CopyButton text={result.formatted || ''} className="shrink-0" />
                                </div>
                            ) : (
                                <span>Failed: {result.id} — {result.error}</span>
                            )}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
