import React, { useEffect, useRef } from 'react';

interface DiffViewerProps {
    htmlContent: string;
}

export const DiffViewer: React.FC<DiffViewerProps> = ({ htmlContent }) => {
    const viewerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (viewerRef.current && (window as any).hljs) {
            const codeBlock = viewerRef.current.querySelector('pre code');
            if (codeBlock) {
                (window as any).hljs.highlightElement(codeBlock as HTMLElement);
            }
        }
    }, [htmlContent]);

    return (
        <div ref={viewerRef} className="bg-gray-800/50 border border-gray-700 rounded-lg shadow-inner overflow-hidden">
            <div 
                className="font-mono text-sm text-gray-200 diff-container"
                dangerouslySetInnerHTML={{ __html: htmlContent }} 
            />
        </div>
    );
};