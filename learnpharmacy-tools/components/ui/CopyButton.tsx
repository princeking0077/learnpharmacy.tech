'use client';

import { useState } from 'react';
import { CopyIcon, CheckIcon } from './icons';

interface CopyButtonProps {
    text: string;
    className?: string;
}

export default function CopyButton({ text, className = '' }: CopyButtonProps) {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <button
            onClick={handleCopy}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                copied
                    ? 'bg-green-50 text-green-700 border-green-200'
                    : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
            } ${className}`}
        >
            {copied ? (
                <>
                    <CheckIcon className="w-3.5 h-3.5" />
                    Copied
                </>
            ) : (
                <>
                    <CopyIcon className="w-3.5 h-3.5" />
                    Copy
                </>
            )}
        </button>
    );
}
