import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import PromptInput from './components/PromptInput';
import ImageDisplay from './components/ImageDisplay';
import { generateImage as generateImageFromApi } from './services/geminiService';

const App: React.FC = () => {
    const [prompt, setPrompt] = useState<string>('');
    const [generatedImage, setGeneratedImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleGenerateImage = useCallback(async () => {
        if (!prompt || isLoading) return;

        setIsLoading(true);
        setError(null);
        setGeneratedImage(null);

        try {
            const imageUrl = await generateImageFromApi(prompt);
            setGeneratedImage(imageUrl);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
            setError(`Failed to generate image. ${errorMessage}`);
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [prompt, isLoading]);

    return (
        <div className="min-h-screen bg-slate-100 text-slate-800 flex flex-col">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-16 flex flex-col items-center justify-center">
                <div className="w-full max-w-6xl flex flex-col lg:flex-row gap-12">
                    <div className="flex-1 lg:max-w-md flex flex-col justify-center">
                        <PromptInput
                            prompt={prompt}
                            setPrompt={setPrompt}
                            onSubmit={handleGenerateImage}
                            isLoading={isLoading}
                        />
                    </div>
                    <div className="flex-1 flex items-center justify-center">
                        <ImageDisplay
                            imageUrl={generatedImage}
                            isLoading={isLoading}
                            error={error}
                            prompt={prompt}
                        />
                    </div>
                </div>
            </main>
            <footer className="text-center p-6 text-slate-500 text-sm">
                <p>Powered by Gemini. Images are AI-generated and may be inaccurate or offensive.</p>
            </footer>
        </div>
    );
};

export default App;