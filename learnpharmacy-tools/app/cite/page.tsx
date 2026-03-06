import type { Metadata } from 'next';
import CitationGenerator from '@/components/CitationTool/CitationGenerator';

export const metadata: Metadata = {
    title: 'Citation Generator — Vancouver, APA, AMA',
    description:
        'Generate properly formatted citations in Vancouver, APA 7th, or AMA 11th styles. Supports DOI, PubMed ID, manual entry, and bulk generation.',
};

export default function CitePage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="text-center mb-8">
                <h1 className="text-3xl font-extrabold text-gray-900 mb-3">Citation Generator</h1>
                <p className="text-gray-500 text-lg">
                    Generate properly formatted citations instantly. Supports Vancouver, APA 7th, and AMA 11th styles.
                </p>
            </div>
            <CitationGenerator />
        </div>
    );
}
