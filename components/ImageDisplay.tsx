import React from 'react';
import { DownloadIcon, SparklesIcon, AlertTriangleIcon } from './icons';

interface ImageDisplayProps {
    imageUrl: string | null;
    isLoading: boolean;
    error: string | null;
    prompt: string;
}

const LoadingState: React.FC = () => (
    <div className="w-full h-full flex flex-col items-center justify-center">
        <div className="w-full h-full bg-slate-200 rounded-lg overflow-hidden">
            <div className="w-full h-full bg-gradient-to-r from-transparent via-slate-100/50 to-transparent animate-shimmer"></div>
        </div>
        <p className="absolute text-slate-600 text-lg">Bringing your vision to life...</p>
    </div>
);

const InitialState: React.FC = () => (
    <div className="flex flex-col items-center justify-center gap-4 text-slate-500 p-8">
        <SparklesIcon className="w-20 h-20 opacity-50" />
        <h3 className="text-xl font-semibold text-slate-700">Let's create something amazing</h3>
        <p className="text-center">Your generated images will appear here once you enter a prompt.</p>
    </div>
);

const ErrorState: React.FC<{ message: string }> = ({ message }) => (
    <div className="flex flex-col items-center justify-center gap-4 text-red-600 p-4">
        <AlertTriangleIcon className="w-16 h-16" />
        <p className="text-lg font-semibold">Oops! Something went wrong.</p>
        <p className="text-center text-sm bg-red-100 text-red-800 p-3 rounded-md">{message}</p>
    </div>
);


const ImageDisplay: React.FC<ImageDisplayProps> = ({ imageUrl, isLoading, error, prompt }) => {

    const getFileName = () => {
        return prompt.substring(0, 50).replace(/[^a-z0-9]/gi, '_').toLowerCase() + '.jpg' || 'generated_image.jpg';
    }

    return (
        <div className="w-full aspect-square bg-white border border-slate-200 rounded-xl shadow-lg flex items-center justify-center p-2 relative overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
                {isLoading && <LoadingState />}
                {error && !isLoading && <ErrorState message={error} />}
                {!isLoading && !error && !imageUrl && <InitialState />}
                {imageUrl && !isLoading && !error && (
                    <>
                        <img
                            src={imageUrl}
                            alt={prompt}
                            className="w-full h-full object-contain rounded-lg animate-fade-in"
                        />
                        <a
                            href={imageUrl}
                            download={getFileName()}
                            className="absolute bottom-4 right-4 bg-white/70 text-slate-800 p-3 rounded-full hover:bg-brand-primary hover:text-white transition-colors duration-300 backdrop-blur-sm shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white focus:ring-brand-primary"
                            title="Download Image"
                        >
                            <DownloadIcon className="w-5 h-5" />
                        </a>
                    </>
                )}
            </div>
            <style>{`
                @keyframes fadeIn {
                    from { opacity: 0; transform: scale(0.98); }
                    to { opacity: 1; transform: scale(1); }
                }
                .animate-fade-in {
                    animation: fadeIn 0.5s ease-in-out;
                }

                @keyframes shimmer {
                    0% { transform: translateX(-100%) skewX(-15deg); }
                    100% { transform: translateX(200%) skewX(-15deg); }
                }
                .animate-shimmer {
                    animation: shimmer 1.5s infinite linear;
                }
            `}</style>
        </div>
    );
};

export default ImageDisplay;