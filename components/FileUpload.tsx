import React, { useState, useRef } from 'react';
import { Loader } from './Loader';

interface FileUploadProps {
    onFileSelect: (file: File) => void;
    isProcessing: boolean;
}

const UploadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M12 15l-3-3m0 0l3-3m-3 3h12" />
    </svg>
);

const FileIcon: React.FC = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-secondary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);


export const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, isProcessing }) => {
    const [fileName, setFileName] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            onFileSelect(file);
        }
    };

    const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isProcessing) setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
        if (isProcessing) return;

        const file = e.dataTransfer.files?.[0];
        if (file) {
            setFileName(file.name);
            onFileSelect(file);
        }
    };

    const handleClick = () => {
        if (!isProcessing) {
            fileInputRef.current?.click();
        }
    };

    const handleSampleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation();
        if (isProcessing) return;

        const mockFile = new File(["sample"], "Project_ConnectSphere_Kickoff.mp3", { type: "audio/mpeg" });
        setFileName(mockFile.name);
        onFileSelect(mockFile);
    };

    return (
        <div 
            className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-300 cursor-pointer 
            ${isProcessing ? 'bg-gray-100 cursor-not-allowed' : 'bg-primary-light border-primary/50 hover:border-primary'}
            ${isDragging ? 'border-primary bg-indigo-100' : ''}`}
            onClick={handleClick}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            role="button"
            aria-label="File upload area"
        >
            <input
                type="file"
                ref={fileInputRef}
                className="hidden"
                onChange={handleFileChange}
                accept="audio/*"
                disabled={isProcessing}
            />
            <div className="flex flex-col items-center justify-center space-y-4">
                {isProcessing ? (
                    <>
                        <Loader />
                        <p className="text-lg font-semibold text-text-secondary">Processing your meeting...</p>
                        <p className="text-sm text-text-secondary">This may take a few moments.</p>
                    </>
                ) : fileName ? (
                    <>
                        <FileIcon />
                        <p className="text-lg font-semibold text-text-primary">File Selected</p>
                        <p className="text-sm text-text-secondary font-mono bg-indigo-100 px-2 py-1 rounded">{fileName}</p>
                        <p className="text-sm text-primary font-semibold pt-2">Click or drag another file to replace</p>
                    </>
                ) : (
                    <>
                        <UploadIcon />
                        <p className="text-lg font-semibold text-text-primary">
                            Drag & drop your meeting audio file here
                        </p>
                        <p className="text-text-secondary">or click to browse</p>
                        
                        <div className="relative pt-4 w-full max-w-xs">
                            <div className="absolute inset-0 flex items-center pt-4" aria-hidden="true">
                                <div className="w-full border-t border-gray-200" />
                            </div>
                            <div className="relative flex justify-center">
                                <span className="bg-primary-light px-2 text-sm text-text-secondary">OR</span>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleSampleClick}
                            disabled={isProcessing}
                            className="font-semibold text-primary hover:text-primary-hover disabled:text-gray-400 disabled:no-underline disabled:cursor-not-allowed transition-colors pt-2"
                            aria-label="Use a sample meeting audio to test the application"
                        >
                            Use a sample meeting
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};
