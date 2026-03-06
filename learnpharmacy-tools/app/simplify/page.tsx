import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Abstract Simplifier',
    description:
        'Simplify complex pharmacy research abstracts into plain language. Coming soon to learnpharmacy.tech.',
};

export default function SimplifyPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                </svg>
            </div>

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold mb-4">
                Coming Soon
            </span>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-4">Abstract Simplifier</h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Paste a dense research abstract and receive a clear, plain-language summary
                suitable for patients, students, or non-specialist colleagues.
            </p>

            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-left">
                <h2 className="text-sm font-semibold text-gray-700 mb-3">What to expect:</h2>
                <ul className="space-y-2 text-sm text-gray-500">
                    {[
                        'Breaks down complex jargon into everyday language',
                        'Retains key findings, limitations, and conclusions',
                        'Ideal for patient education or multi-disciplinary team summaries',
                        'Supports pharmacology, clinical trials, and therapeutics abstracts',
                    ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                            <span className="text-teal-400 mt-0.5">✦</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
