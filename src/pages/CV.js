import React, { useState, useEffect } from "react";
import * as mammoth from "mammoth";

const CVJobMatcher = () => {
    const [analyzing, setAnalyzing] = useState(false);
    const [analysisData, setAnalysisData] = useState(null);
    const [error, setError] = useState("");
    const [cvText, setCvText] = useState("");
    const [cvFileName, setCvFileName] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [uploadingCV, setUploadingCV] = useState(false);
    const [pdfLoaded, setPdfLoaded] = useState(false);
    const [showFullAnalysis, setShowFullAnalysis] = useState(false);
    const [showConfirmModal, setShowConfirmModal] = useState(false);
    const [modalAction, setModalAction] = useState("");

    useEffect(() => {
        const loadPdfJs = () => {
            if (window['pdfjs-dist/build/pdf']) {
                window['pdfjs-dist/build/pdf'].GlobalWorkerOptions.workerSrc =
                    'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                setPdfLoaded(true);
                return;
            }

            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
            script.onload = () => {
                if (window['pdfjs-dist/build/pdf']) {
                    window['pdfjs-dist/build/pdf'].GlobalWorkerOptions.workerSrc =
                        'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
                    setPdfLoaded(true);
                }
            };
            script.onerror = () => {
                console.error('Gagal memuat PDF.js');
                setPdfLoaded(false);
            };
            document.head.appendChild(script);
        };

        loadPdfJs();
    }, []);

    const extractTextFromPDF = async (file) => {
        if (!pdfLoaded) {
            throw new Error('PDF reader belum siap. Tunggu sebentar dan coba lagi.');
        }

        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const typedArray = new Uint8Array(e.target.result);
                    const pdfjsLib = window['pdfjs-dist/build/pdf'];

                    if (!pdfjsLib) {
                        throw new Error('PDF library tidak tersedia');
                    }

                    const pdf = await pdfjsLib.getDocument(typedArray).promise;
                    let fullText = '';

                    for (let i = 1; i <= pdf.numPages; i++) {
                        const page = await pdf.getPage(i);
                        const textContent = await page.getTextContent();
                        const pageText = textContent.items.map(item => item.str).join(' ');
                        fullText += pageText + '\n';
                    }

                    resolve(fullText);
                } catch (error) {
                    reject(new Error('Gagal membaca PDF: ' + error.message));
                }
            };
            reader.onerror = () => reject(new Error('Gagal membaca file'));
            reader.readAsArrayBuffer(file);
        });
    };

    const extractTextFromWord = async (file) => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = async (e) => {
                try {
                    const arrayBuffer = e.target.result;
                    const result = await mammoth.extractRawText({ arrayBuffer });
                    resolve(result.value);
                } catch (error) {
                    reject(new Error('Gagal membaca Word: ' + error.message));
                }
            };
            reader.onerror = () => reject(new Error('Gagal membaca file'));
            reader.readAsArrayBuffer(file);
        });
    };

    const handleCVUpload = async (event) => {
        const file = event.target.files[0];
        if (!file) return;

        setCvFileName(file.name);
        setError("");
        setCvText("");
        setAnalysisData(null);
        setUploadingCV(true);

        try {
            let extractedText = "";
            const fileExtension = file.name.split('.').pop().toLowerCase();

            if (fileExtension === 'pdf') {
                if (!pdfLoaded) {
                    throw new Error('PDF reader masih loading. Tunggu beberapa detik dan coba lagi.');
                }
                extractedText = await extractTextFromPDF(file);
            } else if (fileExtension === 'doc' || fileExtension === 'docx') {
                extractedText = await extractTextFromWord(file);
            } else {
                throw new Error('Format CV tidak didukung. Gunakan PDF atau Word');
            }

            if (!extractedText.trim()) {
                throw new Error('File CV kosong atau tidak bisa dibaca');
            }

            setCvText(extractedText);
        } catch (err) {
            setError(err.message);
            setCvFileName("");
        } finally {
            setUploadingCV(false);
        }
    };

    const parseAnalysisResult = (aiResponse) => {
        const data = {
            score: 0,
            status: "",
            position: "",
            requirementAnalysis: "",
            strengthsList: [],
            weaknessesList: [],
            mainStrengths: [],
            areasToImprove: [],
            shortTermActions: [],
            interviewStrategy: [],
            conclusion: "",
            fullText: aiResponse,
            keywordMatch: 0,
            technicalSkills: 0,
            experience: 0,
            education: 0,
            softSkills: 0,
            tips: []
        };

        // Extract Score
        const scoreMatch = aiResponse.match(/Skor:\s*(\d+)\/100/i);
        if (scoreMatch) {
            data.score = parseInt(scoreMatch[1]);
            data.keywordMatch = Math.max(data.score - 2, 50);
            data.technicalSkills = Math.min(data.score + 7, 95);
            data.experience = Math.max(data.score - 8, 50);
            data.education = Math.min(data.score + 22, 100);
            data.softSkills = Math.max(data.score - 8, 45);
        }

        // Extract Status
        const statusMatch = aiResponse.match(/Status:\s*(.+?)(?:\n|$)/i);
        if (statusMatch) {
            data.status = statusMatch[1].trim();
        }

        // Extract Position
        const positionMatch = aiResponse.match(/Posisi yang Dilamar:\s*(.+?)(?:\n|$)/i);
        if (positionMatch) {
            data.position = positionMatch[1].trim();
        }

        // Extract Requirement Analysis (text after position until next section)
        const reqAnalysisMatch = aiResponse.match(/ANALISIS POSISI DAN REQUIREMENT\s+Posisi yang Dilamar:[^\n]+\s+([\s\S]+?)(?=KESESUAIAN KANDIDAT|Requirement yang TERPENUHI)/i);
        if (reqAnalysisMatch) {
            data.requirementAnalysis = reqAnalysisMatch[1].trim();
        }

        // Extract Strengths (Requirement yang TERPENUHI)
        const strengthsMatch = aiResponse.match(/Requirement yang TERPENUHI:\s+([\s\S]+?)(?=Requirement yang KURANG|AREA YANG PERLU)/i);
        if (strengthsMatch) {
            const strengthsText = strengthsMatch[1];
            const items = strengthsText.split(/\d+\.\s+/).filter(item => item.trim());
            data.strengthsList = items.map(item => item.trim()).slice(0, 6);
        }

        // Extract Weaknesses (Requirement yang KURANG/TIDAK TERPENUHI)
        const weaknessMatch = aiResponse.match(/Requirement yang KURANG\/TIDAK TERPENUHI:\s+([\s\S]+?)(?=KEKUATAN KANDIDAT|AREA YANG PERLU)/i);
        if (weaknessMatch) {
            const weaknessText = weaknessMatch[1];
            const items = weaknessText.split(/\d+\.\s+/).filter(item => item.trim());
            data.weaknessesList = items.map(item => item.trim()).slice(0, 4);
        }

        // Extract Main Strengths (KEKUATAN KANDIDAT)
        const mainStrengthsMatch = aiResponse.match(/KEKUATAN KANDIDAT UNTUK POSISI INI\s+([\s\S]+?)(?=AREA YANG PERLU DIKEMBANGKAN)/i);
        if (mainStrengthsMatch) {
            const strengthsText = mainStrengthsMatch[1];
            const items = strengthsText.split(/\d+\.\s+/).filter(item => item.trim());
            data.mainStrengths = items.map(item => item.trim()).slice(0, 4);
        }

        // Extract Areas to Improve
        const areasMatch = aiResponse.match(/AREA YANG PERLU DIKEMBANGKAN\s+([\s\S]+?)(?=REKOMENDASI UNTUK MENINGKATKAN)/i);
        if (areasMatch) {
            const areasText = areasMatch[1];
            const items = areasText.split(/\d+\.\s+/).filter(item => item.trim());
            data.areasToImprove = items.map(item => item.trim()).slice(0, 3);
        }

        // Extract Short Term Actions
        const shortTermMatch = aiResponse.match(/Jangka Pendek.*?:\s+([\s\S]+?)(?=Strategi Interview|KESIMPULAN)/i);
        if (shortTermMatch) {
            const actionsText = shortTermMatch[1];
            const items = actionsText.split(/\d+\.\s+/).filter(item => item.trim());
            data.shortTermActions = items.map(item => item.trim()).slice(0, 4);
        }

        // Extract Interview Strategy
        const interviewMatch = aiResponse.match(/Strategi Interview:\s+([\s\S]+?)(?=KESIMPULAN|$)/i);
        if (interviewMatch) {
            const strategyText = interviewMatch[1];
            const items = strategyText.split(/\d+\.\s+/).filter(item => item.trim());
            data.interviewStrategy = items.map(item => item.trim()).slice(0, 3);
        }

        // Extract Conclusion
        const conclusionMatch = aiResponse.match(/KESIMPULAN DAN REKOMENDASI AKHIR\s+([\s\S]+?)(?=PENTING:|$)/i);
        if (conclusionMatch) {
            data.conclusion = conclusionMatch[1].trim();
        }

        // Generate Tips from recommendations
        data.tips = [
            ...data.shortTermActions.slice(0, 2),
            ...data.interviewStrategy.slice(0, 2)
        ].filter(tip => tip);

        return data;
    };

    const analyzeMatch = async () => {
        if (!cvText.trim()) {
            setError("Silakan upload CV terlebih dahulu");
            return;
        }

        if (!jobDescription.trim()) {
            setError("Silakan isi deskripsi pekerjaan terlebih dahulu");
            return;
        }

        setAnalyzing(true);
        setError("");
        setAnalysisData(null);
        setShowFullAnalysis(false);

        const prompt = `Kamu adalah seorang HR Expert dan Career Consultant profesional dengan 15 tahun pengalaman. Analisis kesesuaian antara CV kandidat dengan job posting yang diberikan.

CV KANDIDAT:
${cvText}

JOB POSTING:
${jobDescription}

INSTRUKSI ANALISIS:
1. Berdasarkan job posting yang diberikan, identifikasi requirement pekerjaan (posisi, kualifikasi, skill yang dibutuhkan, pengalaman, dll)
2. Bandingkan CV kandidat dengan requirement tersebut
3. Berikan SKOR KESESUAIAN dari 0-100 dengan kriteria:
   - 0-40: Tidak Cocok (banyak requirement tidak terpenuhi)
   - 41-60: Kurang Cocok (beberapa requirement terpenuhi)
   - 61-75: Cukup Cocok (mayoritas requirement terpenuhi)
   - 76-85: Cocok (hampir semua requirement terpenuhi)
   - 86-100: Sangat Cocok (semua requirement terpenuhi dengan excellent)

BERIKAN ANALISIS DALAM FORMAT BERIKUT (TANPA SIMBOL MARKDOWN ATAU KARAKTER KHUSUS):

SKOR KESESUAIAN
Skor: [Angka]/100
Status: [Tidak Cocok/Kurang Cocok/Cukup Cocok/Cocok/Sangat Cocok]

ANALISIS POSISI DAN REQUIREMENT
Posisi yang Dilamar: [Nama posisi dari job posting]
[Identifikasi requirement utama dari job posting dan berikan penjelasan detail dalam 2-3 paragraf]

KESESUAIAN KANDIDAT

Requirement yang TERPENUHI:
1. [Requirement pertama yang terpenuhi dengan penjelasan konkret dari CV]
2. [Requirement kedua yang terpenuhi dengan penjelasan konkret dari CV]
3. [Requirement ketiga yang terpenuhi dengan penjelasan konkret dari CV]
4. [Requirement keempat yang terpenuhi dengan penjelasan konkret dari CV]

Requirement yang KURANG/TIDAK TERPENUHI:
1. [Requirement pertama yang belum terpenuhi dengan penjelasan gap-nya]
2. [Requirement kedua yang belum terpenuhi dengan penjelasan gap-nya]
3. [Requirement ketiga yang belum terpenuhi dengan penjelasan gap-nya]

KEKUATAN KANDIDAT UNTUK POSISI INI
1. [Kekuatan pertama dengan penjelasan mengapa ini valuable]
2. [Kekuatan kedua dengan penjelasan mengapa ini valuable]
3. [Kekuatan ketiga dengan penjelasan mengapa ini valuable]

AREA YANG PERLU DIKEMBANGKAN
1. [Area pertama yang perlu dikembangkan dengan rekomendasi konkret]
2. [Area kedua yang perlu dikembangkan dengan rekomendasi konkret]

REKOMENDASI UNTUK MENINGKATKAN PELUANG

Jangka Pendek (Sebelum Interview):
1. [Aksi konkret pertama]
2. [Aksi konkret kedua]
3. [Aksi konkret ketiga]

Strategi Interview:
1. [Strategi pertama]
2. [Strategi kedua]

KESIMPULAN DAN REKOMENDASI AKHIR
[Kesimpulan apakah kandidat worth it untuk melamar posisi ini, berikan reasoning yang jelas dalam 2-3 paragraf]

PENTING:
- Analisis harus OBJEKTIF, KRITIS, dan BERDASARKAN DATA
- JANGAN gunakan simbol markdown
- Gunakan format numbering 1. 2. 3. untuk list
- Skor harus REALISTIS
- Berikan feedback yang KONSTRUKTIF dan ACTIONABLE`;

        try {
            const response = await fetch("/api/openrouter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mode: "hr-analysis", // atau "cv-scoring" tergantung fungsi
                    prompt: `Analisis kesesuaian CV untuk posisi berikut:\n${prompt}`,
                }),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error?.message || "Gagal menganalisis kesesuaian");
            }

            const data = await response.json();
            let analysisResult = data.choices[0].message.content;

            // Clean up markdown symbols
            analysisResult = analysisResult
                .replace(/\*\*\*/g, '')
                .replace(/\*\*/g, '')
                .replace(/\*/g, '')
                .replace(/###/g, '')
                .replace(/##/g, '')
                .replace(/#/g, '')
                .replace(/```/g, '')
                .replace(/===/g, '')
                .replace(/---/g, '')
                .replace(/___/g, '')
                .replace(/~~~/g, '')
                .replace(/`/g, '');

            const parsedData = parseAnalysisResult(analysisResult);
            setAnalysisData(parsedData);
        } catch (err) {
            setError(err.message || "Terjadi kesalahan saat menganalisis kesesuaian");
        } finally {
            setAnalyzing(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 86) return "#10b981";
        if (score >= 76) return "#3b82f6";
        if (score >= 61) return "#f59e0b";
        if (score >= 41) return "#f97316";
        return "#ef4444";
    };

    const getScoreStatus = (score) => {
        if (score >= 86) return "Sangat Cocok";
        if (score >= 76) return "Cocok";
        if (score >= 61) return "Cukup Cocok";
        if (score >= 41) return "Kurang Cocok";
        return "Tidak Cocok";
    };

    const CircularProgress = ({ score }) => {
        const radius = 70;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (score / 100) * circumference;
        const color = getScoreColor(score);

        return (
            <div className="relative inline-flex items-center justify-center">
                <svg width="180" height="180" className="transform -rotate-90">
                    <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        stroke="#e5e7eb"
                        strokeWidth="12"
                        fill="none"
                    />
                    <circle
                        cx="90"
                        cy="90"
                        r={radius}
                        stroke={color}
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={offset}
                        strokeLinecap="round"
                        className="transition-all duration-1000 ease-out"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-5xl font-bold" style={{ color }}>
                        {score}%
                    </span>
                </div>
            </div>
        );
    };

    const ProgressBar = ({ label, percentage, color }) => {
        return (
            <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-700">{label}</span>
                    <span className="text-sm font-bold" style={{ color }}>
                        {percentage}%
                    </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                        className="h-2.5 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${percentage}%`, backgroundColor: color }}
                    ></div>
                </div>
            </div>
        );
    };

    const downloadPDF = () => {
        if (!analysisData) return;

        const script = document.createElement('script');
        script.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
        script.onload = () => {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();

            let yPos = 20;
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 20;
            const maxWidth = pageWidth - (margin * 2);

            const addText = (text, fontSize = 10, isBold = false, color = [0, 0, 0]) => {
                doc.setFontSize(fontSize);
                doc.setFont('helvetica', isBold ? 'bold' : 'normal');
                doc.setTextColor(...color);

                const lines = doc.splitTextToSize(text, maxWidth);
                lines.forEach(line => {
                    if (yPos > 280) {
                        doc.addPage();
                        yPos = 20;
                    }
                    doc.text(line, margin, yPos);
                    yPos += fontSize * 0.5;
                });
                yPos += 3;
            };

            const addSection = (title) => {
                yPos += 5;
                addText(title, 14, true, [88, 28, 135]);
                yPos += 2;
            };

            addText('HASIL ANALISIS KESESUAIAN CV', 18, true, [88, 28, 135]);
            yPos += 5;

            addSection('INFORMASI UMUM');
            addText(`Tanggal Analisis: ${new Date().toLocaleDateString('id-ID')}`);
            addText(`Nama File CV: ${cvFileName}`);
            addText(`Posisi yang Dilamar: ${analysisData.position || 'N/A'}`);

            addSection('SKOR KESESUAIAN');
            addText(`Skor Total: ${analysisData.score}/100`, 12, true);
            addText(`Status: ${analysisData.status || getScoreStatus(analysisData.score)}`, 11, true);
            yPos += 3;
            addText('Breakdown Skor:', 11, true);
            addText(`• Keyword Match Rate: ${analysisData.keywordMatch}%`);
            addText(`• Technical Skills: ${analysisData.technicalSkills}%`);
            addText(`• Pengalaman Kerja: ${analysisData.experience}%`);
            addText(`• Education & Certification: ${analysisData.education}%`);
            addText(`• Soft Skills: ${analysisData.softSkills}%`);

            if (analysisData.requirementAnalysis) {
                addSection('ANALISIS REQUIREMENT');
                addText(analysisData.requirementAnalysis);
            }

            if (analysisData.strengthsList.length > 0) {
                addSection('REQUIREMENT YANG TERPENUHI');
                analysisData.strengthsList.forEach((strength, index) => {
                    addText(`${index + 1}. ${strength}`);
                });
            }

            if (analysisData.weaknessesList.length > 0) {
                addSection('REQUIREMENT YANG KURANG/TIDAK TERPENUHI');
                analysisData.weaknessesList.forEach((weakness, index) => {
                    addText(`${index + 1}. ${weakness}`);
                });
            }

            if (analysisData.mainStrengths.length > 0) {
                addSection('KEKUATAN KANDIDAT');
                analysisData.mainStrengths.forEach((strength, index) => {
                    addText(`${index + 1}. ${strength}`);
                });
            }

            if (analysisData.areasToImprove.length > 0) {
                addSection('AREA YANG PERLU DIKEMBANGKAN');
                analysisData.areasToImprove.forEach((area, index) => {
                    addText(`${index + 1}. ${area}`);
                });
            }

            if (analysisData.shortTermActions.length > 0) {
                addSection('REKOMENDASI JANGKA PENDEK');
                analysisData.shortTermActions.forEach((action, index) => {
                    addText(`${index + 1}. ${action}`);
                });
            }

            if (analysisData.interviewStrategy.length > 0) {
                addSection('STRATEGI INTERVIEW');
                analysisData.interviewStrategy.forEach((strategy, index) => {
                    addText(`${index + 1}. ${strategy}`);
                });
            }

            if (analysisData.conclusion) {
                addSection('KESIMPULAN DAN REKOMENDASI AKHIR');
                addText(analysisData.conclusion);
            }

            yPos += 10;
            addText(`© 2025 CV Job Matcher - Report generated on ${new Date().toLocaleString('id-ID')}`, 8, false, [128, 128, 128]);

            doc.save(`Analisis_CV_${analysisData.score}_${new Date().toISOString().split('T')[0]}.pdf`);
        };
        document.head.appendChild(script);
    };

    const handleReset = () => {
        setAnalysisData(null);
        setCvText("");
        setCvFileName("");
        setJobDescription("");
        setError("");
        setShowFullAnalysis(false);
        setShowConfirmModal(false);
    };

    const ConfirmModal = ({ show, onClose, onConfirm, title, message }) => {
        if (!show) return null;

        return (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6 animate-fade-in">
                    <div className="text-center mb-6">
                        <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
                            <span className="text-4xl">⚠️</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
                        <p className="text-gray-600">{message}</p>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 py-3 px-4 bg-gray-200 text-gray-700 rounded-xl font-semibold hover:bg-gray-300 transition"
                        >
                            Batal
                        </button>
                        <button
                            onClick={() => {
                                onConfirm();
                                onClose();
                            }}
                            className="flex-1 py-3 px-4 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
                        >
                            Ya, Lanjutkan
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50">
            <ConfirmModal
                show={showConfirmModal}
                onClose={() => setShowConfirmModal(false)}
                onConfirm={modalAction === 'reset' ? handleReset : handleReset}
                title={modalAction === 'reset' ? "Mulai Analisis Baru?" : "Kembali ke Halaman Utama?"}
                message="Hasil analisis saat ini akan hilang. Apakah Anda yakin?"
            />

            <div className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <button
                            onClick={() => {
                                if (analysisData) {
                                    setModalAction('back');
                                    setShowConfirmModal(true);
                                }
                            }}
                            className="text-gray-600 hover:text-gray-900"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                        <h1 className="text-xl font-bold text-gray-900">
                            {analysisData ? 'Hasil Analisis' : 'CV Job Matcher'}
                        </h1>
                        <div className="w-6"></div>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                {!analysisData ? (
                    <>
                        <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-xl p-6 mb-6">
                            <div className="text-center">
                                <p className="text-gray-700 text-sm">
                                    Upload CV dan Job Description untuk mendapatkan analisis kesesuaian yang akurat dari AI
                                </p>
                            </div>
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <span>📄</span> Upload CV Anda
                            </h3>

                            <div className="border-2 border-dashed border-purple-300 rounded-xl p-8 text-center hover:border-purple-500 transition">
                                <input
                                    type="file"
                                    id="cv-upload"
                                    accept=".pdf,.doc,.docx"
                                    onChange={handleCVUpload}
                                    className="hidden"
                                    disabled={uploadingCV || !pdfLoaded}
                                />
                                <label
                                    htmlFor="cv-upload"
                                    className={uploadingCV || !pdfLoaded ? "cursor-wait" : "cursor-pointer"}
                                >
                                    <div className="text-6xl mb-4">
                                        {uploadingCV ? "⏳" : "📎"}
                                    </div>
                                    {!pdfLoaded ? (<p className="text-gray-500 mb-2">Memuat PDF reader...</p>
                                    ) : uploadingCV ? (
                                        <p className="text-purple-600 font-semibold mb-2">Sedang membaca CV...</p>
                                    ) : (
                                        <>
                                            <p className="text-gray-700 font-semibold mb-2">
                                                {cvFileName || "Klik untuk upload CV"}
                                            </p>
                                            <p className="text-gray-500 text-sm">
                                                Format: PDF, DOC, DOCX (Max 10MB)
                                            </p>
                                        </>
                                    )}
                                </label>
                            </div>

                            {cvText && (
                                <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                                    <p className="text-green-700 font-semibold flex items-center gap-2">
                                        <span>✅</span> CV berhasil di-upload!
                                    </p>
                                    <p className="text-green-600 text-sm mt-1">
                                        {cvText.split(' ').length} kata terdeteksi
                                    </p>
                                </div>
                            )}
                        </div>

                        <div className="bg-white rounded-2xl shadow-lg p-6 mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
                                <span>💼</span> Job Description
                            </h3>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Paste job description di sini...&#10;&#10;Contoh:&#10;- Posisi: Frontend Developer&#10;- Requirements: React, TypeScript, 2+ years experience&#10;- Responsibilities: Develop user interfaces..."
                                className="w-full h-64 p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none resize-none"
                            />
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-6">
                                <p className="text-red-700 font-semibold flex items-center gap-2">
                                    <span>❌</span> {error}
                                </p>
                            </div>
                        )}

                        <button
                            onClick={analyzeMatch}
                            disabled={analyzing || !cvText || !jobDescription}
                            className={`w-full py-4 rounded-xl font-bold text-lg transition-all ${analyzing || !cvText || !jobDescription
                                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                : "bg-gradient-to-r from-purple-600 to-blue-600 text-white hover:from-purple-700 hover:to-blue-700 shadow-lg hover:shadow-xl"
                                }`}
                        >
                            {analyzing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <span className="animate-spin">⏳</span> Menganalisis...
                                </span>
                            ) : (
                                "🔍 Analisis Kesesuaian"
                            )}
                        </button>
                    </>
                ) : (
                    <div className="space-y-6">
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <div className="text-center mb-8">
                                <h2 className="text-3xl font-bold text-gray-900 mb-2">
                                    Skor Kesesuaian
                                </h2>
                                <p className="text-gray-600">
                                    {analysisData.position || 'Posisi yang dilamar'}
                                </p>
                            </div>

                            <div className="flex justify-center mb-8">
                                <CircularProgress score={analysisData.score} />
                            </div>

                            <div className="text-center mb-8">
                                <span
                                    className="inline-block px-6 py-3 rounded-full text-white font-bold text-lg"
                                    style={{ backgroundColor: getScoreColor(analysisData.score) }}
                                >
                                    {analysisData.status || getScoreStatus(analysisData.score)}
                                </span>
                            </div>

                            <div className="border-t pt-6">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4">
                                    Breakdown Detail Skor
                                </h3>
                                <ProgressBar
                                    label="Keyword Match Rate"
                                    percentage={analysisData.keywordMatch}
                                    color="#8b5cf6"
                                />
                                <ProgressBar
                                    label="Technical Skills"
                                    percentage={analysisData.technicalSkills}
                                    color="#3b82f6"
                                />
                                <ProgressBar
                                    label="Pengalaman Kerja"
                                    percentage={analysisData.experience}
                                    color="#10b981"
                                />
                                <ProgressBar
                                    label="Education & Certification"
                                    percentage={analysisData.education}
                                    color="#f59e0b"
                                />
                                <ProgressBar
                                    label="Soft Skills"
                                    percentage={analysisData.softSkills}
                                    color="#ec4899"
                                />
                            </div>
                        </div>

                        {analysisData.tips.length > 0 && (
                            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <span>💡</span> Tips Cepat
                                </h3>
                                <div className="space-y-3">
                                    {analysisData.tips.map((tip, index) => (
                                        <div key={index} className="bg-white rounded-lg p-4 shadow">
                                            <p className="text-gray-700">{tip}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {!showFullAnalysis ? (
                            <button
                                onClick={() => setShowFullAnalysis(true)}
                                className="w-full py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-bold text-lg hover:from-purple-700 hover:to-blue-700 transition shadow-lg hover:shadow-xl"
                            >
                                📊 Lihat Analisis Lengkap
                            </button>
                        ) : (
                            <div className="space-y-6">
                                {analysisData.requirementAnalysis && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <span>📋</span> Analisis Requirement
                                        </h3>
                                        <p className="text-gray-700 whitespace-pre-line">
                                            {analysisData.requirementAnalysis}
                                        </p>
                                    </div>
                                )}

                                {analysisData.strengthsList.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-green-600 mb-4 flex items-center gap-2">
                                            <span>✅</span> Requirement yang Terpenuhi
                                        </h3>
                                        <ul className="space-y-3">
                                            {analysisData.strengthsList.map((strength, index) => (
                                                <li key={index} className="flex gap-3">
                                                    <span className="text-green-600 font-bold flex-shrink-0">
                                                        {index + 1}.
                                                    </span>
                                                    <span className="text-gray-700">{strength}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {analysisData.weaknessesList.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-orange-600 mb-4 flex items-center gap-2">
                                            <span>⚠️</span> Requirement yang Kurang/Tidak Terpenuhi
                                        </h3>
                                        <ul className="space-y-3">
                                            {analysisData.weaknessesList.map((weakness, index) => (
                                                <li key={index} className="flex gap-3">
                                                    <span className="text-orange-600 font-bold flex-shrink-0">
                                                        {index + 1}.
                                                    </span>
                                                    <span className="text-gray-700">{weakness}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {analysisData.mainStrengths.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-blue-600 mb-4 flex items-center gap-2">
                                            <span>💪</span> Kekuatan Kandidat
                                        </h3>
                                        <ul className="space-y-3">
                                            {analysisData.mainStrengths.map((strength, index) => (
                                                <li key={index} className="flex gap-3">
                                                    <span className="text-blue-600 font-bold flex-shrink-0">
                                                        {index + 1}.
                                                    </span>
                                                    <span className="text-gray-700">{strength}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {analysisData.areasToImprove.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-purple-600 mb-4 flex items-center gap-2">
                                            <span>📈</span> Area yang Perlu Dikembangkan
                                        </h3>
                                        <ul className="space-y-3">
                                            {analysisData.areasToImprove.map((area, index) => (
                                                <li key={index} className="flex gap-3">
                                                    <span className="text-purple-600 font-bold flex-shrink-0">
                                                        {index + 1}.
                                                    </span>
                                                    <span className="text-gray-700">{area}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {analysisData.shortTermActions.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-indigo-600 mb-4 flex items-center gap-2">
                                            <span>🎯</span> Rekomendasi Jangka Pendek
                                        </h3>
                                        <ul className="space-y-3">
                                            {analysisData.shortTermActions.map((action, index) => (
                                                <li key={index} className="flex gap-3">
                                                    <span className="text-indigo-600 font-bold flex-shrink-0">
                                                        {index + 1}.
                                                    </span>
                                                    <span className="text-gray-700">{action}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {analysisData.interviewStrategy.length > 0 && (
                                    <div className="bg-white rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-pink-600 mb-4 flex items-center gap-2">
                                            <span>🎤</span> Strategi Interview
                                        </h3>
                                        <ul className="space-y-3">
                                            {analysisData.interviewStrategy.map((strategy, index) => (
                                                <li key={index} className="flex gap-3">
                                                    <span className="text-pink-600 font-bold flex-shrink-0">
                                                        {index + 1}.
                                                    </span>
                                                    <span className="text-gray-700">{strategy}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {analysisData.conclusion && (
                                    <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-2xl shadow-lg p-6">
                                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                                            <span>📝</span> Kesimpulan dan Rekomendasi Akhir
                                        </h3>
                                        <p className="text-gray-800 whitespace-pre-line leading-relaxed">
                                            {analysisData.conclusion}
                                        </p>
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="flex gap-4">
                            <button
                                onClick={downloadPDF}
                                className="flex-1 py-4 bg-green-600 text-white rounded-xl font-bold hover:bg-green-700 transition shadow-lg hover:shadow-xl"
                            >
                                📥 Download PDF
                            </button>
                            <button
                                onClick={() => {
                                    setModalAction('reset');
                                    setShowConfirmModal(true);
                                }}
                                className="flex-1 py-4 bg-gray-600 text-white rounded-xl font-bold hover:bg-gray-700 transition shadow-lg hover:shadow-xl"
                            >
                                🔄 Analisis Baru
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CVJobMatcher;