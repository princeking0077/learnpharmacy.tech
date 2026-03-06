import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'About',
    description: 'About learnpharmacy.tech — free pharmacy research tools for students and researchers.',
};

export default function AboutPage() {
    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <h1 className="text-3xl font-extrabold text-gray-900 mb-6">About learnpharmacy.tech</h1>
            <div className="prose prose-gray max-w-none space-y-4 text-gray-600 leading-relaxed">
                <p>
                    learnpharmacy.tech is a free, open-access platform built for pharmacy students,
                    researchers, and healthcare professionals. Our mission is to eliminate the tedious
                    parts of academic research so you can focus on what matters — the science.
                </p>
                <p>
                    We started with a citation generator that supports Vancouver, APA 7th, and AMA 11th
                    styles — because formatting references should not take longer than reading the paper.
                </p>
                <p>
                    Every tool on this platform is free to use, requires no sign-up, and is purpose-built
                    for the pharmacy and healthcare community. More tools are on the way.
                </p>

                <h2 className="text-xl font-bold text-gray-900 mt-8 mb-4">Our Values</h2>
                <ul className="space-y-2">
                    <li className="flex items-start gap-2">
                        <span className="text-brand-500 mt-1 font-bold">•</span>
                        <span><strong>Free forever:</strong> No paywalls, no premium tiers, no hidden costs.</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-brand-500 mt-1 font-bold">•</span>
                        <span><strong>No account required:</strong> Just open the tool and use it.</span>
                    </li>
                    <li className="flex items-start gap-2">
                        <span className="text-brand-500 mt-1 font-bold">•</span>
                        <span><strong>Built for pharmacy:</strong> Every feature is designed with pharmacy workflows in mind.</span>
                    </li>
                </ul>
            </div>
        </div>
    );
}
