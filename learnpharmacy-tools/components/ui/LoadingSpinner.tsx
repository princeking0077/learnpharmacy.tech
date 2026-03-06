import { LoaderIcon } from './icons';

interface LoadingSpinnerProps {
    className?: string;
    label?: string;
}

export default function LoadingSpinner({ className = '', label = 'Loading...' }: LoadingSpinnerProps) {
    return (
        <div className={`flex items-center gap-2 text-sm text-gray-500 ${className}`}>
            <LoaderIcon className="w-4 h-4" />
            <span>{label}</span>
        </div>
    );
}
