'use client';

import CopyButton from '@/components/ui/CopyButton';

interface CitationOutputProps {
    citation: string;
    loading?: boolean;
    error?: string;
}

export default function CitationOutput({ citation, loading, error }: CitationOutputProps) {
    if (loading) {
        return (
            <div className="mt-6 p-4 bg-gray-50 rounded-xl border border-gray-200 animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
                <div className="h-4 bg-gray-200 rounded w-1/2" />
            </div>
        );
    }

    if (error) {
        return (
            <div className="mt-6 p-4 bg-red-50 rounded-xl border border-red-200 text-red-700 text-sm">
                {error}
            </div>
        );
    }

    if (!citation) return null;

    return (
        <div className="mt-6">
            <div className="flex items-center justify-between mb-2">
                <h3 className="text-sm font-semibold text-gray-700">Formatted Citation</h3>
                <CopyButton text={citation} />
            </div>
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-sm text-gray-800 leading-relaxed whitespace-pre-wrap">
                {citation}
            </div>
        </div>
    );
}
