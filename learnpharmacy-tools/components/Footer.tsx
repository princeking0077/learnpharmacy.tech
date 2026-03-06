import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} learnpharmacy.tech — Free pharmacy research tools.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href="/about" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                            About
                        </Link>
                        <Link href="/privacy" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                            Privacy
                        </Link>
                        <Link href="/contact" className="text-sm text-gray-500 hover:text-gray-700 transition-colors">
                            Contact
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
