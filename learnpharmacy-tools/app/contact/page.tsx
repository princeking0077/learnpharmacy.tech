import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Contact',
    description: 'Get in touch with the learnpharmacy.tech team.',
};

export default function ContactPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Contact Us</h1>
            <div className="prose prose-gray max-w-none space-y-4 text-gray-600 leading-relaxed">
                <p>
                    Have feedback, a bug report, or a feature suggestion? We would love to hear from you.
                </p>
                <div className="bg-white rounded-2xl border border-gray-200 p-6 mt-6">
                    <h2 className="text-lg font-bold text-gray-900 mb-3">Get in touch</h2>
                    <p className="text-sm text-gray-500">
                        Email us at{' '}
                        <a href="mailto:hello@learnpharmacy.tech" className="text-brand-600 hover:underline font-medium">
                            hello@learnpharmacy.tech
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}
