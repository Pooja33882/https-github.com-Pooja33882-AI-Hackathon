
import React from 'react';

const SparklesIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-primary" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2.25a.75.75 0 01.75.75v3.136a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM16.136 4.864a.75.75 0 011.06 1.06l-2.214 2.213a.75.75 0 01-1.06-1.06l2.213-2.213zM21.75 12a.75.75 0 01-.75.75h-3.136a.75.75 0 010-1.5h3.136a.75.75 0 01.75.75zM16.136 19.136a.75.75 0 01-1.06 1.06l-2.213-2.213a.75.75 0 011.06-1.06l2.213 2.213zM12 18.75a.75.75 0 01.75.75v3.136a.75.75 0 01-1.5 0V19.5a.75.75 0 01.75-.75zM7.864 19.136a.75.75 0 011.06-1.06l2.213 2.213a.75.75 0 11-1.06 1.06l-2.213-2.213zM2.25 12a.75.75 0 01.75-.75h3.136a.75.75 0 010 1.5H3a.75.75 0 01-.75-.75zM7.864 4.864a.75.75 0 01-1.06 1.06L4.59 3.71a.75.75 0 011.06-1.06l2.214 2.214z" />
    </svg>
);


export const Header: React.FC = () => {
    return (
        <header className="bg-card/80 backdrop-blur-sm shadow-sm sticky top-0 z-10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center space-x-3">
                        <SparklesIcon />
                        <h1 className="text-2xl font-bold text-text-primary">
                            AI Meeting Assistant
                        </h1>
                    </div>
                </div>
            </div>
        </header>
    );
};
