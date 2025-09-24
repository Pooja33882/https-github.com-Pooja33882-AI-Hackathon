
import React from 'react';
import { Card } from './Card';

interface TranscriptionViewProps {
    transcription: string;
    isLoading: boolean;
}

const TranscriptIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

export const TranscriptionView: React.FC<TranscriptionViewProps> = ({ transcription, isLoading }) => {
    return (
        <Card title="Meeting Transcription" icon={<TranscriptIcon />} isLoading={isLoading}>
            {transcription ? (
                 <div className="prose prose-sm max-w-none h-96 overflow-y-auto text-text-secondary whitespace-pre-wrap">
                    {transcription}
                </div>
            ) : (
                <div className="flex items-center justify-center h-full text-text-secondary">
                    <p>Transcription will appear here...</p>
                </div>
            )}
        </Card>
    );
};
