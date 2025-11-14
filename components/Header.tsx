import React from 'react';
import { ImageIcon } from './icons';

const Header: React.FC = () => {
    return (
        <header className="bg-white/70 backdrop-blur-lg border-b border-slate-200 sticky top-0 z-10">
            <div className="container mx-auto px-4 py-4 flex items-center gap-3">
                <ImageIcon className="w-7 h-7 text-brand-primary" />
                <h1 className="text-xl font-semibold text-slate-800">AI Image Generator</h1>
            </div>
        </header>
    );
};

export default Header;