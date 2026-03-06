'use client';

import { useState } from 'react';
import { CitationStyle } from '@/lib/types';
import CitationOutput from './CitationOutput';

interface PmidTabProps {
    style: CitationStyle;
}

export default function PmidTab({ style }: PmidTabProps) {
    const [pmid, setPmid] = useState('');
    const [citation, setCitation] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!pmid.trim()) return;

        setLoading(true);
        setError('');
        setCitation('');

        try {
            const res = await fetch('/api/fetch-pmid', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ pmid: pmid.trim(), style }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to fetch');
            setCitation(data.formatted);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label htmlFor="pmid" className="block text-sm font-medium text-gray-700 mb-1">
                        PubMed ID
                    </label>
                    <input
                        id="pmid"
                        type="text"
                        value={pmid}
                        onChange={(e) => setPmid(e.target.value)}
                        placeholder="e.g. 34567890"
                        className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-shadow"
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !pmid.trim()}
                    className="px-6 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    {loading ? 'Generating...' : 'Generate Citation'}
                </button>
            </form>
            <CitationOutput citation={citation} loading={loading} error={error} />
        </div>
    );
}
