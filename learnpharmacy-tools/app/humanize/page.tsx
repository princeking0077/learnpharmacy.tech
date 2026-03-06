import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'AI Humanizer',
    description:
        'Rewrite AI-generated pharmacy text to sound more natural and human. Coming soon to learnpharmacy.tech.',
};

export default function HumanizePage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
            {/* Icon */}
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6 shadow-lg">
                <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z" />
                    <path strokeLinecap="round" strokeLinejoin="round"
                        d="M5 3l.67 2L8 5.67 5.67 6.33 5 8.33l-.67-2L2 5.67l2.33-.67z" />
                </svg>
            </div>

            <span className="inline-flex items-center px-3 py-1 rounded-full bg-violet-50 border border-violet-200 text-violet-700 text-xs font-semibold mb-4">
                Coming Soon
            </span>
            <h1 className="text-3xl font-extrabold text-gray-900 mb-4">AI Humanizer</h1>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
                Paste AI-generated pharmacy text and get a natural, human-sounding rewrite.
                Designed for literature reviews, case reports, and research summaries.
            </p>

            <div className="bg-white rounded-2xl border border-gray-200 p-8 text-left">
                <h2 className="text-sm font-semibold text-gray-700 mb-3">What to expect:</h2>
                <ul className="space-y-2 text-sm text-gray-500">
                    {[
                        'Preserves scientific accuracy while improving readability',
                        'Adjusts tone for academic or clinical contexts',
                        'Works with pharmacology, therapeutics, and clinical drug texts',
                        'Free to use, no API key required',
                    ].map((item) => (
                        <li key={item} className="flex items-start gap-2">
                            <span className="text-violet-400 mt-0.5">✦</span>
                            {item}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
