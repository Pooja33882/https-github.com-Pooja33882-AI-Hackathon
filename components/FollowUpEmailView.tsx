
import React, { useState } from 'react';
import { Card } from './Card';
import { Button } from './Button';

interface FollowUpEmailViewProps {
    email: string;
    isLoading: boolean;
}

const EmailIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const ClipboardIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7v8a2 2 0 002 2h4a2 2 0 002-2V7a2 2 0 00-2-2h-4a2 2 0 00-2 2z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a2 2 0 012 2v8a2 2 0 01-2 2H8a2 2 0 01-2-2V9a2 2 0 012-2h1" />
    </svg>
);

const CheckIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

export const FollowUpEmailView: React.FC<FollowUpEmailViewProps> = ({ email, isLoading }) => {
    const [copied, setCopied] = useState(false);

    const handleCopy = () => {
        navigator.clipboard.writeText(email);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <Card title="Follow-up Email Draft" icon={<EmailIcon />} isLoading={isLoading}>
            <div className="flex flex-col h-full">
                {email ? (
                    <>
                        <div className="prose prose-sm max-w-none flex-grow h-80 overflow-y-auto text-text-secondary whitespace-pre-wrap mb-4">
                           {email}
                        </div>
                        <div className="flex-shrink-0 pt-4 border-t border-gray-200">
                           <Button onClick={handleCopy} disabled={!email || copied} icon={copied ? <CheckIcon/> : <ClipboardIcon/>}>
                               {copied ? 'Copied!' : 'Copy to Clipboard'}
                           </Button>
                        </div>
                    </>
                ) : (
                    <div className="flex items-center justify-center h-full text-text-secondary">
                        <p>A draft of the follow-up email will be generated here...</p>
                    </div>
                )}
            </div>
        </Card>
    );
};
