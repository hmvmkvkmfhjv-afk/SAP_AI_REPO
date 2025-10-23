
import React from 'react';

interface SqlInputProps {
    title: string;
    value: string;
    onChange: (value: string) => void;
}

export const SqlInput: React.FC<SqlInputProps> = ({ title, value, onChange }) => {
    return (
        <div>
            <label className="block text-lg font-semibold mb-2 text-gray-300">{title}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="-- Paste your SQL code here..."
                className="w-full h-80 p-4 font-mono text-sm bg-gray-900 border-2 border-gray-700 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors duration-200 resize-y text-gray-200"
            />
        </div>
    );
};
