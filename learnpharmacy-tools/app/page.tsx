import type { Metadata } from 'next';
import Link from 'next/link';
import { BookOpenIcon, SparklesIcon, FileTextIcon } from '@/components/ui/icons';

export const metadata: Metadata = {
    title: 'Free Pharmacy Research Tools — learnpharmacy.tech',
    description:
        'Citation generators (Vancouver, APA, AMA), AI humanizer, and abstract simplifier. Free tools for pharmacy students and researchers.',
};

const tools = [
    {
        href: '/cite',
        icon: BookOpenIcon,
        title: 'Citation Generator',
        description:
            'Generate properly formatted citations in Vancouver, APA 7th, or AMA 11th styles. Supports DOI, PubMed ID, manual entry, and bulk generation (up to 50 at once).',
        badge: 'Free · No account',
        color: 'from-blue-500 to-brand-600',
    },
    {
        href: '/humanize',
        icon: SparklesIcon,
        title: 'AI Humanizer',
        description:
            'Rewrite AI-generated pharmacy text to sound more natural and human. Perfect for literature reviews, case reports, and research summaries.',
        badge: 'Coming soon',
        color: 'from-violet-500 to-purple-600',
    },
    {
        href: '/simplify',
        icon: FileTextIcon,
        title: 'Abstract Simplifier',
        description:
            'Paste a complex research abstract and get a plain-language summary you can share with patients or non-specialist colleagues.',
        badge: 'Coming soon',
        color: 'from-teal-500 to-emerald-600',
    },
];

export default function HomePage() {
    return (
        <>
            {/* Hero */}
            <section className="relative py-20 px-4 overflow-hidden">
                {/* Background gradient blob */}
                <div className="absolute inset-0 -z-10 overflow-hidden">
                    <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-brand-100 opacity-40 blur-3xl" />
                    <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-violet-100 opacity-30 blur-3xl" />
                </div>

                <div className="max-w-4xl mx-auto text-center">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold mb-6">
                        ✦ Free forever · No sign-up required
                    </span>
                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight mb-6 tracking-tight">
                        Pharmacy Research
                        <br />
                        <span className="bg-gradient-to-r from-brand-600 to-violet-600 bg-clip-text text-transparent">
                            Tools, Simplified
                        </span>
                    </h1>
                    <p className="text-lg sm:text-xl text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
                        A growing suite of free tools built for pharmacy students, researchers, and
                        healthcare professionals — no account, no paywall, no nonsense.
                    </p>
                    <Link
                        href="/cite"
                        className="inline-flex items-center gap-2 px-7 py-3.5 bg-brand-600 text-white font-semibold rounded-2xl hover:bg-brand-700 shadow-lg shadow-brand-200 transition-all duration-200 hover:-translate-y-0.5"
                    >
                        Start Generating Citations →
                    </Link>
                </div>
            </section>

            {/* Tools grid */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Available Tools</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {tools.map(({ href, icon: Icon, title, description, badge, color }) => (
                        <Link
                            key={href}
                            href={href}
                            className="group relative bg-white rounded-2xl border border-gray-200 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                        >
                            {/* Top gradient bar */}
                            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${color}`} />

                            <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                                <Icon className="w-5 h-5 text-white" />
                            </div>

                            <div className="flex items-start justify-between mb-2">
                                <h3 className="text-base font-bold text-gray-900">{title}</h3>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 border border-gray-200 ml-2 whitespace-nowrap">
                                    {badge}
                                </span>
                            </div>
                            <p className="text-sm text-gray-500 leading-relaxed">{description}</p>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Why section */}
            <section className="bg-gradient-to-br from-brand-950 to-brand-900 text-white py-16 px-4">
                <div className="max-w-3xl mx-auto text-center">
                    <h2 className="text-2xl font-bold mb-4">Why learnpharmacy.tech?</h2>
                    <p className="text-brand-200 leading-relaxed mb-8">
                        We built these tools because we kept wasting time on tedious formatting and rewriting tasks
                        during research. Every tool here is completely free, runs without an account, and is purpose-built
                        for the pharmacy and healthcare community.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
                        {[
                            { stat: '3 Styles', label: 'Vancouver, APA 7th, AMA 11th' },
                            { stat: '50 at once', label: 'Bulk citation generation' },
                            { stat: '0 cost', label: 'Always free, no paywall' },
                        ].map(({ stat, label }) => (
                            <div key={stat} className="bg-white/10 rounded-xl p-5 border border-white/10">
                                <div className="text-2xl font-extrabold text-white mb-1">{stat}</div>
                                <div className="text-sm text-brand-200">{label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
