import React from "react";

const Button = ({ children, onClick, type = "button", className = "" }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            className={`bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300 ${className}`}
        >
            {children}
        </button>
    );
};

const Slide = () => {
    const handleCheckCV = () => {
        window.location.href = '/check-cv';
    };

    const handleAnalyzeCV = () => {
        window.location.href = '/cv';
    };

    const handleCoverLetter = () => {
        window.location.href = '/cover-letter';
    };

    const handleInterview = () => {
        window.location.href = '/interview';
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
            <div className="max-w-3xl w-full bg-white rounded-2xl shadow-xl p-8">
                <div className="text-center mb-8">
                    <h1 className="text-4xl font-bold text-gray-800 mb-2">
                        CV Analyzer
                    </h1>
                    <p className="text-gray-600">
                        Analisis CV Anda dan cocokkan dengan deskripsi pekerjaan
                    </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                    <Button
                        onClick={handleCheckCV}
                        className="flex-1"
                    >
                        Cek CV
                    </Button>
                    <Button
                        onClick={handleAnalyzeCV}
                        className="flex-1"
                    >
                        Analisa CV & Job Description
                    </Button>
                    <Button
                        onClick={handleCoverLetter}
                        className="flex-1"
                    >
                        AI Cover Letter Generator
                    </Button>
                    <Button
                        onClick={handleInterview}
                        className="flex-1"
                    >
                        Interview Q&A + AI Coach
                    </Button>
                </div>

                <div className="text-center py-12 text-gray-500">
                    <p>Pilih salah satu opsi di atas untuk memulai</p>
                </div>
            </div>
        </div>
    );
};

export default Slide;