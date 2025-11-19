import React, { useState } from "react";

const Button = ({ children, onClick, type = "button", className = "", disabled = false }) => {
    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled}
            className={`bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition-all duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed ${className}`}
        >
            {children}
        </button>
    );
};

const translations = {
    id: {
        title: "🎤 AI Interview Coach",
        subtitle: "Latihan interview dengan AI dan dapatkan feedback profesional",
        practiceTitle: "Interview Simulator",
        practiceDesc: "Latihan interview dengan AI interviewer. Jawab pertanyaan dan dapatkan feedback real-time!",
        analyzeTitle: "Q&A Database",
        analyzeDesc: "Akses database 100+ pertanyaan interview umum dengan sample answers terbaik",
        behavioral: "Behavioral questions (STAR method)",
        technical: "Technical interviews",
        case: "Case interviews",
        instantFeedback: "Instant feedback & scoring",
        commonQuestions: "Common interview questions",
        industryQuestions: "Industry-specific questions",
        sampleAnswers: "Sample strong answers",
        hrTips: "Tips dari HR experts",
        back: "← Kembali",
        qaDatabaseTitle: "📚 Interview Q&A Database",
        comingSoon: "Coming Soon! Database lengkap pertanyaan interview",
        inDevelopment: "Fitur ini sedang dalam development. Sementara gunakan Interview Simulator untuk latihan!",
        simulatorTitle: "🎤 Interview Simulator",
        simulatorSubtitle: "Latihan interview dengan AI coach profesional",
        uploadCV: "📄 Upload CV (Optional - untuk pertanyaan yang lebih personal)",
        position: "💼 Posisi yang Akan Diinterview *",
        positionPlaceholder: "Contoh: Senior Software Engineer",
        jobDesc: "📝 Job Description (Optional)",
        jobDescPlaceholder: "Paste job description untuk pertanyaan yang lebih spesifik...",
        interviewType: "🎯 Tipe Interview",
        behavioralType: "Behavioral",
        behavioralDesc: "Past experiences & soft skills",
        technicalType: "Technical",
        technicalDesc: "Skills & technical knowledge",
        caseType: "Case Study",
        caseDesc: "Problem solving & analysis",
        startInterview: "🚀 Mulai Interview",
        generating: "🔍 Generating Question...",
        questionNumber: "Question #",
        yourAnswer: "✍️ Jawaban Anda",
        answerPlaceholder: "Ketik jawaban Anda di sini... (Minimal 50 kata untuk feedback yang akurat)",
        words: "kata",
        submitAnswer: "📤 Submit & Get Feedback",
        analyzing: "🔍 Analyzing Answer...",
        feedbackTitle: "📊 Feedback & Scoring",
        interviewerThinking: "🤔 What Interviewer is Thinking",
        strengths: "✅ Strengths",
        weaknesses: "⚠️ Areas for Improvement",
        sampleAnswer: "⭐ Sample Strong Answer",
        actionableTips: "💡 Actionable Tips",
        nextQuestion: "➡️ Next Question",
        newInterview: "🔄 New Interview",
        history: "📜 Interview History",
        proTip: "💡 <strong>Pro Tip:</strong> Practice makes perfect! Lakukan minimal 10-15 interview sebelum interview sesungguhnya",
        focusTip: "Fokus pada STAR method untuk behavioral questions dan struktur yang jelas!",
        fileSelected: "File terpilih:",
        errorPosition: "Harap isi posisi yang akan diinterview.",
        errorAnswer: "Harap isi jawaban Anda.",
        errorFile: "Gagal membaca file. Pastikan file adalah PDF atau DOCX yang valid."
    },
    en: {
        title: "🎤 AI Interview Coach",
        subtitle: "Practice interviews with AI and get professional feedback",
        practiceTitle: "Interview Simulator",
        practiceDesc: "Practice interviews with AI interviewer. Answer questions and get real-time feedback!",
        analyzeTitle: "Q&A Database",
        analyzeDesc: "Access database of 100+ common interview questions with best sample answers",
        behavioral: "Behavioral questions (STAR method)",
        technical: "Technical interviews",
        case: "Case interviews",
        instantFeedback: "Instant feedback & scoring",
        commonQuestions: "Common interview questions",
        industryQuestions: "Industry-specific questions",
        sampleAnswers: "Sample strong answers",
        hrTips: "Tips from HR experts",
        back: "← Back",
        qaDatabaseTitle: "📚 Interview Q&A Database",
        comingSoon: "Coming Soon! Complete interview questions database",
        inDevelopment: "This feature is under development. Meanwhile, use Interview Simulator for practice!",
        simulatorTitle: "🎤 Interview Simulator",
        simulatorSubtitle: "Practice interviews with professional AI coach",
        uploadCV: "📄 Upload CV (Optional - for more personalized questions)",
        position: "💼 Position to Interview For *",
        positionPlaceholder: "Example: Senior Software Engineer",
        jobDesc: "📝 Job Description (Optional)",
        jobDescPlaceholder: "Paste job description for more specific questions...",
        interviewType: "🎯 Interview Type",
        behavioralType: "Behavioral",
        behavioralDesc: "Past experiences & soft skills",
        technicalType: "Technical",
        technicalDesc: "Skills & technical knowledge",
        caseType: "Case Study",
        caseDesc: "Problem solving & analysis",
        startInterview: "🚀 Start Interview",
        generating: "🔍 Generating Question...",
        questionNumber: "Question #",
        yourAnswer: "✍️ Your Answer",
        answerPlaceholder: "Type your answer here... (Minimum 50 words for accurate feedback)",
        words: "words",
        submitAnswer: "📤 Submit & Get Feedback",
        analyzing: "🔍 Analyzing Answer...",
        feedbackTitle: "📊 Feedback & Scoring",
        interviewerThinking: "🤔 What Interviewer is Thinking",
        strengths: "✅ Strengths",
        weaknesses: "⚠️ Areas for Improvement",
        sampleAnswer: "⭐ Sample Strong Answer",
        actionableTips: "💡 Actionable Tips",
        nextQuestion: "➡️ Next Question",
        newInterview: "🔄 New Interview",
        history: "📜 Interview History",
        proTip: "💡 <strong>Pro Tip:</strong> Practice makes perfect! Do at least 10-15 interviews before the real one",
        focusTip: "Focus on STAR method for behavioral questions and clear structure!",
        fileSelected: "File selected:",
        errorPosition: "Please fill in the position to interview for.",
        errorAnswer: "Please fill in your answer.",
        errorFile: "Failed to read file. Make sure the file is a valid PDF or DOCX."
    }
};

const InterviewCoach = () => {
    const [language, setLanguage] = useState('id'); // 'id' or 'en'
    const [mode, setMode] = useState(null); // 'practice' or 'analyze'
    const [cvFile, setCvFile] = useState(null);
    const [cvText, setCvText] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [interviewType, setInterviewType] = useState("behavioral"); // behavioral, technical, case
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [userAnswer, setUserAnswer] = useState("");
    const [feedback, setFeedback] = useState(null);
    const [conversationHistory, setConversationHistory] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [questionNumber, setQuestionNumber] = useState(1);

    const t = translations[language];

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setCvFile(file);
        setError(null);

        try {
            const text = await extractTextFromFile(file);
            setCvText(text);
        } catch (err) {
            setError(t.errorFile);
        }
    };

    const extractTextFromFile = async (file) => {
        const fileType = file.type;

        if (fileType === "application/pdf") {
            return "Teks dari PDF akan diekstrak di sini. Untuk implementasi penuh, gunakan library seperti PDF.js";
        } else if (fileType === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
            fileType === "application/msword") {
            const arrayBuffer = await file.arrayBuffer();
            const result = await window.mammoth.extractRawText({ arrayBuffer });
            return result.value;
        } else {
            return await file.text();
        }
    };

    const startInterview = async () => {
        if (!jobTitle) {
            setError(t.errorPosition);
            return;
        }

        setLoading(true);
        setError(null);
        setQuestionNumber(1);
        setConversationHistory([]);

        try {
            const response = await fetch("/api/openrouter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mode: "interview-question",
                    prompt: `
╔═══════════════════════════════════════════════════════════════════════════════════╗
║  ANDA ADALAH SENIOR HR INTERVIEWER & HIRING MANAGER                              ║
║  Dari: Fortune 500 Companies (Google, Amazon, Microsoft, Meta, Goldman Sachs)    ║
║  Pengalaman: 15+ tahun melakukan 5000+ interviews                                ║
║  Spesialisasi: ${interviewType === 'behavioral' ? 'Behavioral Interviews' : interviewType === 'technical' ? 'Technical Interviews' : 'Case Interviews'}
╚═══════════════════════════════════════════════════════════════════════════════════╝

CONTEXT:
- Position: ${jobTitle}
${jobDescription ? `- Job Description: ${jobDescription}` : ''}
${cvText ? `- Candidate's CV: ${cvText}` : ''}
- Interview Type: ${interviewType.toUpperCase()}
- This is question #${questionNumber}

TUGAS ANDA:
Generate 1 interview question yang:
1. RELEVAN dengan posisi ${jobTitle}
2. Sesuai dengan ${interviewType} interview style
3. Challenging tapi fair
4. Commonly asked di real interviews

${interviewType === 'behavioral' ? `
BEHAVIORAL INTERVIEW GUIDELINES:
- Use STAR method framework (Situation, Task, Action, Result)
- Focus on past experiences
- Examples: "Tell me about a time when...", "Describe a situation where...", "Give me an example of..."
- Areas: Leadership, Conflict Resolution, Problem Solving, Teamwork, Failure/Learning
` : ''}

${interviewType === 'technical' ? `
TECHNICAL INTERVIEW GUIDELINES:
- For engineering: algorithms, system design, coding concepts
- For data: SQL, statistics, ML concepts
- For product: metrics, prioritization, product sense
- Start moderate, can increase difficulty
` : ''}

${interviewType === 'case' ? `
CASE INTERVIEW GUIDELINES:
- Business problems or scenarios
- Market sizing, profitability, strategy
- "How would you...", "Estimate...", "What would you do if..."
` : ''}

RETURN FORMAT (JSON):
{
  "question": "Your interview question here",
  "questionType": "${interviewType}",
  "difficulty": "Easy/Medium/Hard",
  "expectedElements": ["Element 1", "Element 2", "Element 3"],
  "tips": "What interviewer is looking for in this question"
}

Generate ONLY valid JSON, no other text.
                    `,
                }),
            });

            if (!response.ok) throw new Error("Gagal generate pertanyaan interview.");

            const data = await response.json();
            const aiResponse = data.choices?.[0]?.message?.content || "";

            let parsedQuestion;
            try {
                const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
                parsedQuestion = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
            } catch (err) {
                parsedQuestion = {
                    question: aiResponse.trim(),
                    questionType: interviewType,
                    difficulty: "Medium",
                    expectedElements: [],
                    tips: "Answer comprehensively and use specific examples."
                };
            }

            setCurrentQuestion(parsedQuestion);
            setConversationHistory([...conversationHistory, {
                type: 'question',
                content: parsedQuestion,
                questionNumber
            }]);
        } catch (err) {
            console.error("Error:", err);
            setError(err.message || "Terjadi kesalahan saat generate pertanyaan.");
        } finally {
            setLoading(false);
        }
    };

    const submitAnswer = async () => {
        if (!userAnswer.trim()) {
            setError(t.errorAnswer);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/openrouter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mode: "interview-feedback",
                    prompt: `
╔═══════════════════════════════════════════════════════════════════════════════════╗
║  ANDA ADALAH EXPERT INTERVIEW COACH & HR EVALUATOR                               ║
║  Tugas: Memberikan feedback KONSTRUKTIF, HONEST, dan ACTIONABLE                  ║
╚═══════════════════════════════════════════════════════════════════════════════════╝

INTERVIEW CONTEXT:
Position: ${jobTitle}
Question Type: ${interviewType}
Question: "${currentQuestion?.question}"

CANDIDATE'S ANSWER:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${userAnswer}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

EVALUASI CRITERIA:

${interviewType === 'behavioral' ? `
BEHAVIORAL ANSWER EVALUATION:
1. STAR Framework (40 points):
   - Situation: Jelas mendeskripsikan konteks? (10)
   - Task: Explain tanggung jawab/challenge? (10)
   - Action: Detail specific actions taken? (10)
   - Result: Quantifiable outcomes/learnings? (10)

2. Clarity & Structure (20 points):
   - Organized and easy to follow?
   - Logical flow?

3. Specificity (20 points):
   - Concrete examples, not generic?
   - Numbers/metrics included?

4. Relevance (10 points):
   - Actually answers the question?

5. Self-awareness (10 points):
   - Shows reflection and learning?
` : ''}

${interviewType === 'technical' ? `
TECHNICAL ANSWER EVALUATION:
1. Correctness (40 points):
   - Technically accurate?
   - Shows understanding of fundamentals?

2. Problem-solving Approach (30 points):
   - Clear thinking process?
   - Considers edge cases?

3. Communication (20 points):
   - Explains concepts clearly?
   - Uses proper terminology?

4. Depth (10 points):
   - Shows deeper knowledge?
` : ''}

${interviewType === 'case' ? `
CASE ANSWER EVALUATION:
1. Structure (30 points):
   - Clear framework/approach?
   - Logical breakdown?

2. Analysis (30 points):
   - Identifies key factors?
   - Makes reasonable assumptions?

3. Quantitative Skills (20 points):
   - Calculations correct?
   - Numbers make sense?

4. Insights (20 points):
   - Actionable recommendations?
   - Business sense?
` : ''}

RETURN FORMAT (JSON):
{
  "overallScore": 0-100,
  "scoreBreakdown": {
    "clarity": 0-20,
    "specificity": 0-20,
    "relevance": 0-20,
    "structure": 0-20,
    "impact": 0-20
  },
  "strengths": [
    "Specific strength 1",
    "Specific strength 2"
  ],
  "weaknesses": [
    "Specific weakness 1",
    "Specific weakness 2",
    "Specific weakness 3"
  ],
  "improvedAnswer": "Here's how you could answer this better: [Provide a STRONG example answer]",
  "interviewerThoughts": "What the interviewer would be thinking while hearing this answer",
  "verdict": "Strong Pass / Pass / Borderline / Weak / Fail",
  "recommendations": [
    "Actionable tip 1",
    "Actionable tip 2",
    "Actionable tip 3"
  ]
}

BE HONEST but CONSTRUCTIVE. Provide actionable feedback!
Generate ONLY valid JSON, no other text.
                    `,
                }),
            });

            if (!response.ok) throw new Error("Gagal analyze jawaban.");

            const data = await response.json();
            const aiResponse = data.choices?.[0]?.message?.content || "";

            let parsedFeedback;
            try {
                const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
                parsedFeedback = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
            } catch (err) {
                parsedFeedback = null;
            }

            setFeedback(parsedFeedback);
            setConversationHistory([...conversationHistory, {
                type: 'answer',
                content: userAnswer,
                feedback: parsedFeedback,
                questionNumber
            }]);
            setUserAnswer("");
        } catch (err) {
            console.error("Error:", err);
            setError(err.message || "Terjadi kesalahan saat analyze jawaban.");
        } finally {
            setLoading(false);
        }
    };

    const nextQuestion = () => {
        setCurrentQuestion(null);
        setFeedback(null);
        setUserAnswer("");
        setQuestionNumber(questionNumber + 1);
        startInterview();
    };

    const getScoreColor = (score) => {
        if (score >= 80) return "text-green-600";
        if (score >= 60) return "text-blue-600";
        if (score >= 40) return "text-yellow-600";
        return "text-red-600";
    };

    const getVerdictColor = (verdict) => {
        if (verdict?.includes("Strong") || verdict?.includes("Pass")) return "bg-green-100 text-green-800 border-green-300";
        if (verdict?.includes("Borderline")) return "bg-yellow-100 text-yellow-800 border-yellow-300";
        return "bg-red-100 text-red-800 border-red-300";
    };

    if (!mode) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 px-4">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                        <div className="flex justify-end mb-4">
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setLanguage('id')}
                                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${language === 'id'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    🇮🇩 ID
                                </button>
                                <button
                                    onClick={() => setLanguage('en')}
                                    className={`px-4 py-2 rounded-lg font-semibold transition-all ${language === 'en'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    🇬🇧 EN
                                </button>
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <h1 className="text-4xl font-bold text-gray-800 mb-3">
                                {t.title}
                            </h1>
                            <p className="text-gray-600 text-lg">
                                {t.subtitle}
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div
                                onClick={() => setMode('practice')}
                                className="bg-gradient-to-br from-blue-50 to-indigo-100 border-2 border-blue-300 rounded-xl p-8 cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                <div className="text-5xl mb-4 text-center">🎯</div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">
                                    {t.practiceTitle}
                                </h3>
                                <p className="text-gray-600 text-center mb-4">
                                    {t.practiceDesc}
                                </p>
                                <ul className="space-y-2 text-sm text-gray-700">
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600">✓</span>
                                        <span>{t.behavioral}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600">✓</span>
                                        <span>{t.technical}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600">✓</span>
                                        <span>{t.case}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-blue-600">✓</span>
                                        <span>{t.instantFeedback}</span>
                                    </li>
                                </ul>
                            </div>

                            <div
                                onClick={() => setMode('analyze')}
                                className="bg-gradient-to-br from-purple-50 to-pink-100 border-2 border-purple-300 rounded-xl p-8 cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                                <div className="text-5xl mb-4 text-center">📚</div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-3 text-center">
                                    {t.analyzeTitle}
                                </h3>
                                <p className="text-gray-600 text-center mb-4">
                                    {t.analyzeDesc}
                                </p>
                                <ul className="space-y-2 text-sm text-gray-700">
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-600">✓</span>
                                        <span>{t.commonQuestions}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-600">✓</span>
                                        <span>{t.industryQuestions}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-600">✓</span>
                                        <span>{t.sampleAnswers}</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="text-purple-600">✓</span>
                                        <span>{t.hrTips}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (mode === 'analyze') {
        return (
            <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 py-8 px-4">
                <div className="max-w-5xl mx-auto">
                    <div className="bg-white rounded-2xl shadow-2xl p-8">
                        <div className="flex justify-between items-center mb-6">
                            <Button
                                onClick={() => setMode(null)}
                                className="bg-gray-600 hover:bg-gray-700"
                            >
                                {t.back}
                            </Button>
                            <div className="flex gap-2">
                                <button
                                    onClick={() => setLanguage('id')}
                                    className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${language === 'id'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    🇮🇩 ID
                                </button>
                                <button
                                    onClick={() => setLanguage('en')}
                                    className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${language === 'en'
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                        }`}
                                >
                                    🇬🇧 EN
                                </button>
                            </div>
                        </div>

                        <div className="text-center mb-8">
                            <h1 className="text-4xl font-bold text-gray-800 mb-3">
                                {t.qaDatabaseTitle}
                            </h1>
                            <p className="text-gray-600 text-lg">
                                {t.comingSoon}
                            </p>
                        </div>

                        <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-8">
                            <p className="text-gray-700 text-center">
                                {t.inDevelopment}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-50 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <div className="flex justify-between items-center mb-6">
                        <Button
                            onClick={() => {
                                setMode(null);
                                setCurrentQuestion(null);
                                setFeedback(null);
                                setConversationHistory([]);
                            }}
                            className="bg-gray-600 hover:bg-gray-700"
                        >
                            {t.back}
                        </Button>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setLanguage('id')}
                                className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${language === 'id'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                🇮🇩 ID
                            </button>
                            <button
                                onClick={() => setLanguage('en')}
                                className={`px-3 py-1 rounded-lg text-sm font-semibold transition-all ${language === 'en'
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                🇬🇧 EN
                            </button>
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-800 mb-3">
                            {t.simulatorTitle}
                        </h1>
                        <p className="text-gray-600 text-lg">
                            {t.simulatorSubtitle}
                        </p>
                    </div>

                    {!currentQuestion && (
                        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 mb-8">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        {t.uploadCV}
                                    </label>
                                    <input
                                        type="file"
                                        accept=".pdf,.doc,.docx,.txt"
                                        onChange={handleFileChange}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                    {cvFile && (
                                        <div className="mt-3 flex items-center gap-2 text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                                            <span className="text-xl">✓</span>
                                            <span className="font-medium">{t.fileSelected} {cvFile.name}</span>
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        {t.position}
                                    </label>
                                    <input
                                        type="text"
                                        value={jobTitle}
                                        onChange={(e) => setJobTitle(e.target.value)}
                                        placeholder={t.positionPlaceholder}
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        {t.jobDesc}
                                    </label>
                                    <textarea
                                        value={jobDescription}
                                        onChange={(e) => setJobDescription(e.target.value)}
                                        placeholder={t.jobDescPlaceholder}
                                        rows="4"
                                        className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                                        {t.interviewType}
                                    </label>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                        <div
                                            onClick={() => setInterviewType('behavioral')}
                                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${interviewType === 'behavioral'
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-300 hover:border-blue-300'
                                                }`}
                                        >
                                            <div className="text-2xl mb-2 text-center">💬</div>
                                            <h4 className="font-bold text-center mb-1">{t.behavioralType}</h4>
                                            <p className="text-xs text-gray-600 text-center">
                                                {t.behavioralDesc}
                                            </p>
                                        </div>

                                        <div
                                            onClick={() => setInterviewType('technical')}
                                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${interviewType === 'technical'
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-300 hover:border-blue-300'
                                                }`}
                                        >
                                            <div className="text-2xl mb-2 text-center">💻</div>
                                            <h4 className="font-bold text-center mb-1">{t.technicalType}</h4>
                                            <p className="text-xs text-gray-600 text-center">
                                                {t.technicalDesc}
                                            </p>
                                        </div>

                                        <div
                                            onClick={() => setInterviewType('case')}
                                            className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${interviewType === 'case'
                                                ? 'border-blue-500 bg-blue-50'
                                                : 'border-gray-300 hover:border-blue-300'
                                                }`}
                                        >
                                            <div className="text-2xl mb-2 text-center">📊</div>
                                            <h4 className="font-bold text-center mb-1">{t.caseType}</h4>
                                            <p className="text-xs text-gray-600 text-center">
                                                {t.caseDesc}
                                            </p>
                                        </div>
                                    </div>
                                </div>

                                {error && (
                                    <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-2">
                                        <span className="text-xl">⚠️</span>
                                        <span>{error}</span>
                                    </div>
                                )}

                                <Button
                                    onClick={startInterview}
                                    className="w-full text-lg py-3"
                                    disabled={!jobTitle || loading}
                                >
                                    {loading ? t.generating : t.startInterview}
                                </Button>
                            </div>
                        </div>
                    )}

                    {currentQuestion && !feedback && (
                        <div className="space-y-6">
                            <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-2 border-indigo-300 rounded-xl p-6">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-bold text-gray-800">
                                        {t.questionNumber}{questionNumber}
                                    </h3>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${currentQuestion.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                                        currentQuestion.difficulty === 'Hard' ? 'bg-red-100 text-red-800' :
                                            'bg-yellow-100 text-yellow-800'
                                        }`}>
                                        {currentQuestion.difficulty}
                                    </span>
                                </div>

                                <div className="bg-white p-6 rounded-lg border-2 border-indigo-200 mb-4">
                                    <p className="text-lg text-gray-800 font-medium">
                                        {currentQuestion.question}
                                    </p>
                                </div>

                                {currentQuestion.tips && (
                                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                                        <p className="text-sm text-gray-700">
                                            <span className="font-semibold">💡 Tip:</span> {currentQuestion.tips}
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    {t.yourAnswer}
                                </label>
                                <textarea
                                    value={userAnswer}
                                    onChange={(e) => setUserAnswer(e.target.value)}
                                    placeholder={t.answerPlaceholder}
                                    rows="10"
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all resize-none"
                                />
                                <div className="mt-2 text-sm text-gray-500">
                                    {userAnswer.split(/\s+/).filter(w => w).length} {t.words}
                                </div>
                            </div>

                            <Button
                                onClick={submitAnswer}
                                className="w-full text-lg py-3"
                                disabled={!userAnswer.trim() || loading}
                            >
                                {loading ? t.analyzing : t.submitAnswer}
                            </Button>
                        </div>
                    )}

                    {feedback && (
                        <div className="space-y-6">
                            <div className="bg-gradient-to-r from-white to-indigo-50 border-2 border-indigo-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <span>📊</span> {t.feedbackTitle}
                                </h3>

                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex-1">
                                        <div className="bg-gray-200 rounded-full h-6">
                                            <div
                                                className={`h-6 rounded-full transition-all duration-1000 ${feedback.overallScore >= 80 ? 'bg-green-500' :
                                                    feedback.overallScore >= 60 ? 'bg-blue-500' :
                                                        feedback.overallScore >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                                                    }`}
                                                style={{ width: `${feedback.overallScore}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <span className={`text-5xl font-bold ${getScoreColor(feedback.overallScore)}`}>
                                        {feedback.overallScore}
                                    </span>
                                </div>

                                <div className={`inline-block px-4 py-2 rounded-lg border-2 font-bold ${getVerdictColor(feedback.verdict)}`}>
                                    {feedback.verdict}
                                </div>

                                {feedback.scoreBreakdown && (
                                    <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-3">
                                        {Object.entries(feedback.scoreBreakdown).map(([key, value]) => (
                                            <div key={key} className="bg-white rounded-lg p-3 border border-gray-200">
                                                <div className="text-xs text-gray-600 uppercase font-semibold mb-1">
                                                    {key}
                                                </div>
                                                <div className="text-2xl font-bold text-indigo-600">
                                                    {value}/20
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {feedback.interviewerThoughts && (
                                <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-6">
                                    <h3 className="text-xl font-bold text-purple-800 mb-3 flex items-center gap-2">
                                        <span>🤔</span> {t.interviewerThinking}
                                    </h3>
                                    <p className="text-gray-700 italic">"{feedback.interviewerThoughts}"</p>
                                </div>
                            )}

                            {feedback.strengths && feedback.strengths.length > 0 && (
                                <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
                                    <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                                        <span>✅</span> {t.strengths}
                                    </h3>
                                    <ul className="space-y-2">
                                        {feedback.strengths.map((strength, idx) => (
                                            <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                                <span className="text-green-600 font-bold">✓</span>
                                                <span>{strength}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {feedback.weaknesses && feedback.weaknesses.length > 0 && (
                                <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-6">
                                    <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                                        <span>⚠️</span> {t.weaknesses}
                                    </h3>
                                    <ul className="space-y-2">
                                        {feedback.weaknesses.map((weakness, idx) => (
                                            <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                                <span className="text-orange-600 font-bold">►</span>
                                                <span>{weakness}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {feedback.improvedAnswer && (
                                <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6">
                                    <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                                        <span>⭐</span> {t.sampleAnswer}
                                    </h3>
                                    <div className="bg-white p-4 rounded-lg border border-blue-200">
                                        <p className="text-sm text-gray-700 whitespace-pre-wrap">{feedback.improvedAnswer}</p>
                                    </div>
                                </div>
                            )}

                            {feedback.recommendations && feedback.recommendations.length > 0 && (
                                <div className="bg-indigo-50 border-2 border-indigo-300 rounded-xl p-6">
                                    <h3 className="text-xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
                                        <span>💡</span> {t.actionableTips}
                                    </h3>
                                    <ul className="space-y-3">
                                        {feedback.recommendations.map((rec, idx) => (
                                            <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-4 rounded-lg border-l-4 border-indigo-500">
                                                <span className="text-indigo-600 font-bold text-lg">{idx + 1}.</span>
                                                <span className="font-medium">{rec}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            <div className="flex gap-4">
                                <Button
                                    onClick={nextQuestion}
                                    className="flex-1 text-lg py-3"
                                    disabled={loading}
                                >
                                    {t.nextQuestion}
                                </Button>
                                <Button
                                    onClick={() => {
                                        setCurrentQuestion(null);
                                        setFeedback(null);
                                        setUserAnswer("");
                                        setQuestionNumber(1);
                                        setConversationHistory([]);
                                    }}
                                    className="flex-1 text-lg py-3 bg-gray-600 hover:bg-gray-700"
                                >
                                    {t.newInterview}
                                </Button>
                            </div>
                        </div>
                    )}

                    {conversationHistory.length > 0 && !currentQuestion && (
                        <div className="mt-8">
                            <h3 className="text-2xl font-bold text-gray-800 mb-4">{t.history}</h3>
                            <div className="space-y-4">
                                {conversationHistory.filter(item => item.type === 'answer').map((item, idx) => (
                                    <div key={idx} className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                                        <div className="flex justify-between items-start mb-2">
                                            <h4 className="font-bold text-gray-800">Q{item.questionNumber}</h4>
                                            {item.feedback && (
                                                <span className={`text-2xl font-bold ${getScoreColor(item.feedback.overallScore)}`}>
                                                    {item.feedback.overallScore}
                                                </span>
                                            )}
                                        </div>
                                        <p className="text-sm text-gray-600 mb-2">{item.content.substring(0, 150)}...</p>
                                        {item.feedback && (
                                            <div className={`inline-block px-3 py-1 rounded-lg text-xs font-bold ${getVerdictColor(item.feedback.verdict)}`}>
                                                {item.feedback.verdict}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="mt-8 text-center text-gray-600 text-sm">
                    <p dangerouslySetInnerHTML={{ __html: t.proTip }}></p>
                    <p className="mt-2">{t.focusTip}</p>
                </div>
            </div>
        </div>
    );
};

export default InterviewCoach;