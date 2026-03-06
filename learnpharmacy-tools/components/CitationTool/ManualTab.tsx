'use client';

import { useState } from 'react';
import { CitationStyle, ArticleMetadata } from '@/lib/types';
import { formatCitation } from '@/lib/formatCitation';
import CitationOutput from './CitationOutput';

interface ManualTabProps {
    style: CitationStyle;
}

export default function ManualTab({ style }: ManualTabProps) {
    const [form, setForm] = useState({
        title: '',
        authorFamily: '',
        authorGiven: '',
        journal: '',
        year: '',
        volume: '',
        issue: '',
        pages: '',
        doi: '',
    });
    const [citation, setCitation] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const authors = form.authorFamily
            ? form.authorFamily.split(';').map((fam, i) => {
                const givens = form.authorGiven.split(';');
                return { family: fam.trim(), given: (givens[i] || '').trim() };
            })
            : [];

        const metadata: ArticleMetadata = {
            title: form.title,
            authors,
            journal: form.journal,
            year: form.year,
            volume: form.volume,
            issue: form.issue,
            pages: form.pages,
            doi: form.doi,
            pmid: '',
            url: '',
        };

        setCitation(formatCitation(metadata, style));
    };

    const fields = [
        { name: 'title', label: 'Article Title', placeholder: 'Title of the article' },
        { name: 'authorFamily', label: 'Author Last Name(s)', placeholder: 'Smith; Johnson (semicolon-separated)' },
        { name: 'authorGiven', label: 'Author First Name(s)', placeholder: 'John; Alice (semicolon-separated)' },
        { name: 'journal', label: 'Journal Name', placeholder: 'e.g. Pharmacological Research' },
        { name: 'year', label: 'Year', placeholder: 'e.g. 2024' },
        { name: 'volume', label: 'Volume', placeholder: 'e.g. 189' },
        { name: 'issue', label: 'Issue', placeholder: 'e.g. 1' },
        { name: 'pages', label: 'Pages', placeholder: 'e.g. 45-52' },
        { name: 'doi', label: 'DOI (optional)', placeholder: 'e.g. 10.1016/...' },
    ];

    return (
        <div>
            <form onSubmit={handleSubmit} className="space-y-3">
                {fields.map(({ name, label, placeholder }) => (
                    <div key={name}>
                        <label htmlFor={name} className="block text-sm font-medium text-gray-700 mb-1">
                            {label}
                        </label>
                        <input
                            id={name}
                            name={name}
                            type="text"
                            value={(form as any)[name]}
                            onChange={handleChange}
                            placeholder={placeholder}
                            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-shadow"
                        />
                    </div>
                ))}
                <button
                    type="submit"
                    disabled={!form.title || !form.authorFamily}
                    className="px-6 py-2.5 bg-brand-600 text-white text-sm font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    Generate Citation
                </button>
            </form>
            <CitationOutput citation={citation} />
        </div>
    );
}
