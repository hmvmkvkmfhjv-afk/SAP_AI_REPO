
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { SqlInput } from './components/SqlInput';
import { DiffViewer } from './components/DiffViewer';
import { Loader } from './components/Loader';
import { compareSql } from './services/geminiService';

const initialSqlA = `SELECT
    u.id,
    u.name,
    u.email,
    p.product_name,
    p.price
FROM
    users u
JOIN
    purchases p ON u.id = p.user_id
WHERE
    u.signup_date > '2023-01-01'
ORDER BY
    u.name;`;

const initialSqlB = `SELECT
    u.id,
    u.name,
    u.email,
    pr.product_name,
    pr.price,
    u.last_login
FROM
    users u
INNER JOIN
    purchases pr ON u.id = pr.user_id
WHERE
    u.signup_date >= '2023-01-01'
    AND u.is_active = 1
ORDER BY
    u.name ASC;`;

const App: React.FC = () => {
    const [sqlA, setSqlA] = useState<string>(initialSqlA);
    const [sqlB, setSqlB] = useState<string>(initialSqlB);
    const [diffResult, setDiffResult] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);

    const handleCompare = useCallback(async () => {
        if (!sqlA || !sqlB) {
            setError('Please provide SQL code in both text areas.');
            return;
        }
        setIsLoading(true);
        setError(null);
        setDiffResult('');

        try {
            const result = await compareSql(sqlA, sqlB);
            setDiffResult(result);
        } catch (err) {
            setError('Failed to compare SQL. Please try again.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    }, [sqlA, sqlB]);

    return (
        <div className="min-h-screen bg-gray-900 text-gray-200 font-sans">
            <Header />
            <main className="container mx-auto p-4 md:p-8">
                <div className="bg-gray-800/50 rounded-lg shadow-2xl p-4 sm:p-6 border border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <SqlInput title="Original SQL" value={sqlA} onChange={setSqlA} />
                        <SqlInput title="Modified SQL" value={sqlB} onChange={setSqlB} />
                    </div>
                    <div className="flex justify-center">
                        <button
                            onClick={handleCompare}
                            disabled={isLoading}
                            className="w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-900 disabled:text-gray-400 disabled:cursor-not-allowed text-white font-bold py-3 px-10 rounded-lg transition-all duration-300 ease-in-out transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-indigo-500/50 shadow-lg"
                        >
                            {isLoading ? (
                                <div className="flex items-center space-x-2">
                                    <Loader />
                                    <span>Analyzing...</span>
                                </div>
                            ) : (
                                'Compare SQL'
                            )}
                        </button>
                    </div>
                </div>

                {error && (
                    <div className="mt-8 bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
                        <strong className="font-bold">Error: </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                
                {diffResult && !isLoading && (
                    <div className="mt-8">
                        <h2 className="text-2xl font-bold mb-4 text-center text-gray-300">Comparison Result</h2>
                        <DiffViewer htmlContent={diffResult} />
                    </div>
                )}

                {!diffResult && !isLoading && !error && (
                    <div className="mt-8 text-center text-gray-500">
                        <p>Enter SQL in both boxes and click "Compare SQL" to see the differences.</p>
                    </div>
                )}
            </main>
        </div>
    );
};

export default App;
