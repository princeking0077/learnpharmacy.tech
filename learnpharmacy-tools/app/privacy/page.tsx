import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Privacy Policy',
    description: 'Privacy policy for learnpharmacy.tech.',
};

export default function PrivacyPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Privacy Policy</h1>
            <div className="prose prose-gray max-w-none space-y-4 text-gray-600 leading-relaxed">
                <p><strong>Last updated:</strong> March 2026</p>
                <p>
                    learnpharmacy.tech respects your privacy. Here is how we handle your data:
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Data We Collect</h2>
                <p>
                    We do not collect personal data. We do not require registration or login.
                    We do not use cookies for tracking.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Data You Submit</h2>
                <p>
                    When you use our tools (e.g., the citation generator), the data you enter
                    (DOIs, PubMed IDs, text) is processed in real-time and is not stored on our servers.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Analytics</h2>
                <p>
                    We may use privacy-friendly, cookieless analytics to understand usage patterns.
                    No personally identifiable information is collected.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-3">Contact</h2>
                <p>
                    If you have questions about this policy, reach out via our{' '}
                    <a href="/contact" className="text-brand-600 hover:underline">contact page</a>.
                </p>
            </div>
        </div>
    );
}
