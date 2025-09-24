
import React, { useState, useCallback, useEffect } from 'react';
import { Header } from './components/Header';
import { FileUpload } from './components/FileUpload';
import { TranscriptionView } from './components/TranscriptionView';
import { ActionItemsView } from './components/ActionItemsView';
import { FollowUpEmailView } from './components/FollowUpEmailView';
import { generateMockTranscription, extractActionItems, generateFollowUpEmail } from './services/geminiService';
import { ActionItem } from './types';

interface LoadingState {
    transcription: boolean;
    actionItems: boolean;
    email: boolean;
}

const App: React.FC = () => {
    const [audioFile, setAudioFile] = useState<File | null>(null);
    const [transcription, setTranscription] = useState<string>('');
    const [actionItems, setActionItems] = useState<ActionItem[]>([]);
    const [followUpEmail, setFollowUpEmail] = useState<string>('');
    const [loading, setLoading] = useState<LoadingState>({
        transcription: false,
        actionItems: false,
        email: false,
    });
    const [error, setError] = useState<string | null>(null);

    const resetState = useCallback(() => {
        setTranscription('');
        setActionItems([]);
        setFollowUpEmail('');
        setError(null);
        setLoading({ transcription: false, actionItems: false, email: false });
    }, []);

    const handleFileSelect = (file: File | null) => {
        if (file) {
            resetState();
            setAudioFile(file);
        }
    };

    const processMeetingFile = useCallback(async (file: File) => {
        setLoading(prev => ({ ...prev, transcription: true }));
        setError(null);

        try {
            const generatedTranscription = await generateMockTranscription(file.name);
            setTranscription(generatedTranscription);
            setLoading(prev => ({ ...prev, transcription: false, actionItems: true, email: true }));

            // Kick off action item extraction and email generation in parallel
            const [actionItemsResult, emailResult] = await Promise.allSettled([
                extractActionItems(generatedTranscription),
                generateFollowUpEmail(generatedTranscription) // Initially generate email without action items for speed
            ]);
            
            let finalActionItems: ActionItem[] = [];
            if (actionItemsResult.status === 'fulfilled') {
                finalActionItems = actionItemsResult.value;
                setActionItems(finalActionItems);
            } else {
                console.error("Error extracting action items:", actionItemsResult.reason);
                setError('Failed to extract action items.');
            }
            setLoading(prev => ({ ...prev, actionItems: false }));

            // If action items were extracted successfully, regenerate email with them for better context
            if (finalActionItems.length > 0) {
                 const updatedEmail = await generateFollowUpEmail(generatedTranscription, finalActionItems);
                 setFollowUpEmail(updatedEmail);
            } else if (emailResult.status === 'fulfilled') {
                setFollowUpEmail(emailResult.value);
            } else {
                 console.error("Error generating follow-up email:", emailResult.reason);
                 setError(prevError => prevError ? `${prevError} And failed to generate email.` : 'Failed to generate follow-up email.');
            }
            setLoading(prev => ({ ...prev, email: false }));

        } catch (err) {
            console.error(err);
            setError('An unexpected error occurred. Please try again.');
            setLoading({ transcription: false, actionItems: false, email: false });
        }
    }, []);

    useEffect(() => {
        if (audioFile) {
            processMeetingFile(audioFile);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [audioFile]);

    return (
        <div className="min-h-screen bg-background text-text-primary font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="max-w-3xl mx-auto mb-8 animate-fade-in">
                    <FileUpload onFileSelect={handleFileSelect} isProcessing={Object.values(loading).some(Boolean)} />
                </div>
                
                {error && (
                    <div className="max-w-3xl mx-auto my-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg animate-fade-in" role="alert">
                        <p className="font-bold">Error</p>
                        <p>{error}</p>
                    </div>
                )}

                {audioFile && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8 animate-slide-in-up" style={{ animationDelay: '200ms' }}>
                        <div className="lg:col-span-2">
                             <TranscriptionView transcription={transcription} isLoading={loading.transcription} />
                        </div>
                        <div>
                             <ActionItemsView actionItems={actionItems} isLoading={loading.actionItems} />
                        </div>
                        <div>
                            <FollowUpEmailView email={followUpEmail} isLoading={loading.email} />
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
