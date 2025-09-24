
import React from 'react';
import { Card } from './Card';
import { ActionItem } from '../types';

interface ActionItemsViewProps {
    actionItems: ActionItem[];
    isLoading: boolean;
}

const CheckListIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
    </svg>
);

export const ActionItemsView: React.FC<ActionItemsViewProps> = ({ actionItems, isLoading }) => {
    return (
        <Card title="Action Items" icon={<CheckListIcon />} isLoading={isLoading}>
            {actionItems.length > 0 ? (
                <ul className="space-y-4 h-96 overflow-y-auto">
                    {actionItems.map((item, index) => (
                        <li key={index} className="flex items-start space-x-3 p-3 bg-gray-50 rounded-lg">
                           <div className="flex-shrink-0 mt-1 h-5 w-5 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold">
                                {index + 1}
                           </div>
                           <div>
                               <p className="text-sm font-medium text-text-primary">{item.task}</p>
                               <p className="text-xs text-text-secondary font-semibold bg-primary-light text-primary px-2 py-1 rounded-full inline-block mt-1">
                                   @{item.assignee}
                               </p>
                           </div>
                        </li>
                    ))}
                </ul>
            ) : (
                <div className="flex items-center justify-center h-full text-text-secondary">
                    <p>Action items will be extracted here...</p>
                </div>
            )}
        </Card>
    );
};
