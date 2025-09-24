
import React from 'react';
import { Loader } from './Loader';

interface CardProps {
    title: string;
    icon: React.ReactNode;
    isLoading: boolean;
    children: React.ReactNode;
    className?: string;
}

export const Card: React.FC<CardProps> = ({ title, icon, isLoading, children, className = '' }) => {
    return (
        <div className={`bg-card rounded-xl shadow-md overflow-hidden h-full flex flex-col ${className}`}>
            <div className="p-5 border-b border-gray-200 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <div className="text-primary">{icon}</div>
                    <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
                </div>
                {isLoading && <Loader />}
            </div>
            <div className="p-6 flex-grow relative">
                <div className={`transition-opacity duration-300 ${isLoading ? 'opacity-20' : 'opacity-100'}`}>
                    {children}
                </div>
            </div>
        </div>
    );
};
