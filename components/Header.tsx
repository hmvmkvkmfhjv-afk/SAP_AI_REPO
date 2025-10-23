
import React from 'react';

export const Header: React.FC = () => (
    <header className="p-6 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">
            AI-Powered SQL Comparator
        </h1>
        <p className="text-gray-400 text-lg">
            Visually highlight differences between two SQL queries.
        </p>
    </header>
);
