'use client';

import { useState } from 'react';
import { CitationStyle } from '@/lib/types';
import DoiTab from './DoiTab';
import PmidTab from './PmidTab';
import ManualTab from './ManualTab';
import BulkTab from './BulkTab';

const tabs = [
    { id: 'doi', label: 'DOI Lookup' },
    { id: 'pmid', label: 'PubMed ID' },
    { id: 'manual', label: 'Manual Entry' },
    { id: 'bulk', label: 'Bulk (up to 50)' },
] as const;

const styles: { value: CitationStyle; label: string }[] = [
    { value: 'vancouver', label: 'Vancouver' },
    { value: 'apa', label: 'APA 7th' },
    { value: 'ama', label: 'AMA 11th' },
];

type TabId = (typeof tabs)[number]['id'];

export default function CitationGenerator() {
    const [activeTab, setActiveTab] = useState<TabId>('doi');
    const [style, setStyle] = useState<CitationStyle>('vancouver');

    return (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Style selector */}
            <div className="px-6 pt-6 pb-4 border-b border-gray-100">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Citation Style</label>
                <div className="flex gap-2">
                    {styles.map(({ value, label }) => (
                        <button
                            key={value}
                            onClick={() => setStyle(value)}
                            className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors ${
                                style === value
                                    ? 'bg-brand-50 text-brand-700 border-brand-200'
                                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab selector */}
            <div className="px-6 pt-4 border-b border-gray-100">
                <div className="flex gap-1">
                    {tabs.map(({ id, label }) => (
                        <button
                            key={id}
                            onClick={() => setActiveTab(id)}
                            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                                activeTab === id
                                    ? 'bg-gray-50 text-brand-700 border-b-2 border-brand-600'
                                    : 'text-gray-500 hover:text-gray-700'
                            }`}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Tab content */}
            <div className="p-6">
                {activeTab === 'doi' && <DoiTab style={style} />}
                {activeTab === 'pmid' && <PmidTab style={style} />}
                {activeTab === 'manual' && <ManualTab style={style} />}
                {activeTab === 'bulk' && <BulkTab style={style} />}
            </div>
        </div>
    );
}
