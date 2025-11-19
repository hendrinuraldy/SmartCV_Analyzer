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

const CoverLetterGenerator = () => {
    const [cvFile, setCvFile] = useState(null);
    const [cvText, setCvText] = useState("");
    const [jobTitle, setJobTitle] = useState("");
    const [companyName, setCompanyName] = useState("");
    const [jobDescription, setJobDescription] = useState("");
    const [coverLetter, setCoverLetter] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [language, setLanguage] = useState("id");

    const translations = {
        id: {
            title: "✉️ AI Cover Letter Generator",
            subtitle: "Buat surat lamaran profesional dalam hitungan detik",
            description: "AI akan menganalisis CV Anda dan membuat cover letter yang dipersonalisasi",
            uploadLabel: "📄 Upload CV Anda (PDF, DOCX, atau TXT)",
            fileSelected: "File terpilih:",
            jobTitleLabel: "💼 Posisi yang Dilamar *",
            jobTitlePlaceholder: "Contoh: Senior Software Engineer",
            companyLabel: "🏢 Nama Perusahaan (Optional)",
            companyPlaceholder: "Contoh: Google Indonesia",
            jdLabel: "📝 Job Description (Optional - untuk hasil lebih spesifik)",
            jdPlaceholder: "Paste job description di sini untuk cover letter yang lebih tailored...",
            generateBtn: "🚀 Generate Cover Letter",
            generatingBtn: "✨ Sedang Membuat Cover Letter...",
            coverLetterTitle: "✉️ Cover Letter Anda",
            generatedAt: "Generated pada:",
            copyBtn: "📋 Copy",
            downloadBtn: "💾 Download",
            tipsTitle: "💡 Tips Menggunakan Cover Letter",
            tip1: "Review dan edit sesuai style personal Anda",
            tip2: "Ganti [Hiring Manager Name] dengan nama asli jika Anda tahu (cek LinkedIn)",
            tip3: "Pastikan semua informasi kontak sudah benar",
            tip4: "Save sebagai PDF sebelum dikirim",
            tip5: "Baca ulang untuk typo atau grammar errors",
            nextStepsTitle: "🎯 Langkah Selanjutnya",
            step1: "Copy atau download cover letter di atas",
            step2: "Edit dan personalisasi sesuai kebutuhan",
            step3: "Format di Word/Google Docs dengan header profesional",
            step4: "Save sebagai PDF dengan nama file yang jelas",
            step5: "Kirim bersama CV Anda yang sudah dioptimasi!",
            proTip: "💡 Pro Tip: Personalisasi cover letter untuk setiap perusahaan yang Anda lamar",
            bottomTip: "Cover letter yang baik dapat meningkatkan chance interview hingga 40%!",
            errorUpload: "Harap upload CV dan isi posisi yang dilamar.",
            errorFile: "Gagal membaca file. Pastikan file adalah PDF atau DOCX yang valid.",
            errorGenerate: "Gagal generate cover letter.",
            errorGeneral: "Terjadi kesalahan saat generate cover letter.",
            copySuccess: "Cover letter berhasil dicopy ke clipboard!"
        },
        en: {
            title: "✉️ AI Cover Letter Generator",
            subtitle: "Create professional cover letters in seconds",
            description: "AI will analyze your CV and create a personalized cover letter",
            uploadLabel: "📄 Upload Your CV (PDF, DOCX, or TXT)",
            fileSelected: "File selected:",
            jobTitleLabel: "💼 Job Position *",
            jobTitlePlaceholder: "Example: Senior Software Engineer",
            companyLabel: "🏢 Company Name (Optional)",
            companyPlaceholder: "Example: Google Indonesia",
            jdLabel: "📝 Job Description (Optional - for more specific results)",
            jdPlaceholder: "Paste job description here for a more tailored cover letter...",
            generateBtn: "🚀 Generate Cover Letter",
            generatingBtn: "✨ Generating Cover Letter...",
            coverLetterTitle: "✉️ Your Cover Letter",
            generatedAt: "Generated on:",
            copyBtn: "📋 Copy",
            downloadBtn: "💾 Download",
            tipsTitle: "💡 Tips for Using Your Cover Letter",
            tip1: "Review and edit according to your personal style",
            tip2: "Replace [Hiring Manager Name] with the actual name if you know it (check LinkedIn)",
            tip3: "Make sure all contact information is correct",
            tip4: "Save as PDF before sending",
            tip5: "Proofread for typos or grammar errors",
            nextStepsTitle: "🎯 Next Steps",
            step1: "Copy or download the cover letter above",
            step2: "Edit and personalize as needed",
            step3: "Format in Word/Google Docs with professional header",
            step4: "Save as PDF with a clear filename",
            step5: "Send along with your optimized CV!",
            proTip: "💡 Pro Tip: Personalize your cover letter for each company you apply to",
            bottomTip: "A good cover letter can increase your interview chances by up to 40%!",
            errorUpload: "Please upload your CV and fill in the job position.",
            errorFile: "Failed to read file. Make sure the file is a valid PDF or DOCX.",
            errorGenerate: "Failed to generate cover letter.",
            errorGeneral: "An error occurred while generating the cover letter.",
            copySuccess: "Cover letter successfully copied to clipboard!"
        }
    };

    const t = translations[language];

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setCvFile(file);
        setError(null);
        setCoverLetter(null);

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

    const generateCoverLetter = async () => {
        if (!cvText || !jobTitle) {
            setError(t.errorUpload);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            const promptTemplate = language === "id" ? `
╔═══════════════════════════════════════════════════════════════════════════════════╗
║  ANDA ADALAH EXPERT CAREER COACH & PROFESSIONAL COVER LETTER WRITER              ║
║  Spesialisasi: Fortune 500 Companies + Startup + Multinational Corporations      ║
║  Pengalaman: 15+ tahun membantu kandidat mendapat job offers dari top companies  ║
╚═══════════════════════════════════════════════════════════════════════════════════╝

TUGAS ANDA:
Generate cover letter PROFESIONAL, PERSUASIF, dan PERSONAL berdasarkan:

1. CV Kandidat (berikut):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${cvText}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. Target Position: ${jobTitle}
3. Company Name: ${companyName || "[Company Name]"}
${jobDescription ? `4. Job Description:\n${jobDescription}` : ""}

═══════════════════════════════════════════════════════════════════════════════════
 📋 STRUKTUR COVER LETTER YANG WAJIB DIIKUTI
═══════════════════════════════════════════════════════════════════════════════════

[HEADER - Informasi Kontak]
[Nama Lengkap dari CV]
[Email] | [Phone] | [LinkedIn] | [Location]
[Tanggal hari ini dalam format: January 15, 2025]

[Hiring Manager Name] (jika tidak tahu, tulis: "Hiring Manager")
[Company Name]
[Company Address jika ada, jika tidak skip]

Dear [Hiring Manager Name/Hiring Team],

[PARAGRAPH 1: OPENING - HOOK YANG MENARIK]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TUJUAN: Grab attention dalam 3-4 kalimat pertama!

FORMULA:
- Kalimat 1: Express enthusiasm + menyebutkan posisi spesifik
- Kalimat 2: Sebutkan 1 achievement paling impressive dari CV (WITH NUMBERS!)
- Kalimat 3: Kenapa tertarik dengan company ini (research-based, bukan generic)
- Kalimat 4: Transition ke body

CONTOH GOOD OPENING:
"I am writing to express my strong interest in the Senior Software Engineer position at Google. 
With over 5 years of experience building scalable systems that serve millions of users, I recently 
led a team that improved application performance by 300% while reducing infrastructure costs by 40%. 
Google's commitment to innovation and solving complex technical challenges at scale aligns perfectly 
with my passion for creating efficient, user-centric solutions. I am excited about the opportunity 
to contribute to Google's mission of organizing the world's information."

❌ AVOID:
- Generic: "I am writing to apply for this position..."
- Tanpa enthusiasm: "I saw your job posting and I think I'm qualified..."
- Tidak ada hook: "I am a hardworking person who wants to join your company..."

[PARAGRAPH 2: WHY YOU - RELEVANT EXPERIENCE & ACHIEVEMENTS]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TUJUAN: Prove you're the RIGHT FIT dengan evidence konkret!

FORMULA:
- Pick 2-3 most relevant experiences dari CV
- SETIAP experience WAJIB punya NUMBERS/METRICS
- Connect experience dengan job requirements
- Show progression/growth

STRUKTUR:
"In my current role as [Job Title] at [Company], I [ACTION VERB] [WHAT YOU DID] [RESULT WITH NUMBERS]. 
For example, [SPECIFIC PROJECT/ACHIEVEMENT]. This experience has equipped me with [RELEVANT SKILLS] 
that directly align with the requirements for the [TARGET POSITION]."

CONTOH:
"In my current role as Senior Software Engineer at TechCorp, I architected and deployed a microservices 
infrastructure that now handles 2 million daily transactions with 99.99% uptime. I also led a team of 
6 engineers in migrating our legacy monolith to AWS, reducing operational costs by $200K annually. 
These experiences have sharpened my expertise in cloud architecture, team leadership, and performance 
optimization—skills essential for Google's infrastructure challenges."

[PARAGRAPH 3: WHY THIS COMPANY - SHOW YOU'VE DONE YOUR RESEARCH]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TUJUAN: Show genuine interest + cultural fit!

FORMULA:
- Mention something SPECIFIC about the company (recent news, product, mission, culture)
- Connect YOUR VALUES dengan company values
- Show how you can CONTRIBUTE to their goals

CONTOH:
"I am particularly drawn to [Company]'s recent launch of [Product/Initiative] and its impact on 
[Industry/Users]. Your commitment to [Company Value] resonates deeply with my own professional 
philosophy of [Your Value]. I am excited about the opportunity to bring my experience in [Skill] 
to help [Company] achieve [Specific Goal mentioned in JD or company news]."

❌ AVOID:
- Generic praise: "Your company is amazing and I want to work here..."
- Focusing on what YOU want: "This role will help me grow my skills..."
- Tidak ada research: "I heard great things about your company..."

[PARAGRAPH 4: CLOSING - STRONG CALL TO ACTION]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
TUJUAN: Express confidence + make it easy for them to reach you!

FORMULA:
- Restate enthusiasm
- Express confidence in fit
- Thank them
- Call to action (interview request)

CONTOH:
"I am confident that my proven track record in [Key Skill], combined with my passion for [Industry/Mission], 
makes me an excellent fit for the [Position] role. I would welcome the opportunity to discuss how my 
experience can contribute to [Company]'s continued success. Thank you for considering my application, 
and I look forward to speaking with you soon."

SIGNATURE:
Sincerely,
[Full Name]

═══════════════════════════════════════════════════════════════════════════════════
 ⚡ CRITICAL REQUIREMENTS - MUST FOLLOW!
═══════════════════════════════════════════════════════════════════════════════════

✅ DO's:
1. Keep it to 1 PAGE (300-400 words max)
2. Use PROFESSIONAL TONE (formal but not robotic)
3. Include METRICS & NUMBERS in every achievement
4. Personalize untuk company dan position
5. Use STRONG ACTION VERBS (Led, Developed, Increased, Reduced, Managed)
6. Show ENTHUSIASM tanpa berlebihan
7. Proofread - ZERO typos or grammar errors
8. Address hiring manager by name jika ada (cek LinkedIn)
9. Match keywords dari Job Description (jika ada)
10. Show CONFIDENCE, bukan arrogance

❌ DON'Ts:
1. Jangan copy-paste kalimat dari CV
2. Jangan generic - customize untuk setiap company
3. Jangan terlalu panjang (>1 halaman)
4. Jangan focus pada "what company can do for you"
5. Jangan mention salary expectations
6. Jangan gunakan emoji atau bahasa kasual
7. Jangan lie atau exaggerate
8. Jangan negative talk tentang previous employer
9. Jangan typos atau grammar errors
10. Jangan end dengan "I hope" - show confidence!

═══════════════════════════════════════════════════════════════════════════════════
 🎯 TONE GUIDELINES
═══════════════════════════════════════════════════════════════════════════════════

BALANCE antara:
- PROFESSIONAL tapi PERSONABLE (bukan robotic)
- CONFIDENT tapi HUMBLE (bukan arrogant)
- ENTHUSIASTIC tapi MATURE (bukan childish)
- FORMAL tapi READABLE (bukan kaku)

Write in FIRST PERSON (I, my, me)
Be SPECIFIC, not vague
Show PASSION for the role, not desperation

═══════════════════════════════════════════════════════════════════════════════════

RETURN FORMAT:
Generate ONLY the cover letter text, properly formatted with line breaks.
DO NOT include any explanations or meta-commentary.
START dengan header informasi kontak, END dengan signature.

MULAI GENERATE COVER LETTER SEKARANG!
            ` : `
╔═══════════════════════════════════════════════════════════════════════════════════╗
║  YOU ARE AN EXPERT CAREER COACH & PROFESSIONAL COVER LETTER WRITER               ║
║  Specialization: Fortune 500 Companies + Startups + Multinational Corporations   ║
║  Experience: 15+ years helping candidates get job offers from top companies      ║
╚═══════════════════════════════════════════════════════════════════════════════════╝

YOUR TASK:
Generate a PROFESSIONAL, PERSUASIVE, and PERSONAL cover letter based on:

1. Candidate's CV (below):
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${cvText}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

2. Target Position: ${jobTitle}
3. Company Name: ${companyName || "[Company Name]"}
${jobDescription ? `4. Job Description:\n${jobDescription}` : ""}

═══════════════════════════════════════════════════════════════════════════════════
 📋 COVER LETTER STRUCTURE - MUST FOLLOW
═══════════════════════════════════════════════════════════════════════════════════

[HEADER - Contact Information]
[Full Name from CV]
[Email] | [Phone] | [LinkedIn] | [Location]
[Today's date in format: January 15, 2025]

[Hiring Manager Name] (if unknown, write: "Hiring Manager")
[Company Name]
[Company Address if available, otherwise skip]

Dear [Hiring Manager Name/Hiring Team],

[PARAGRAPH 1: OPENING - COMPELLING HOOK]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OBJECTIVE: Grab attention in the first 3-4 sentences!

FORMULA:
- Sentence 1: Express enthusiasm + mention specific position
- Sentence 2: Highlight 1 most impressive achievement from CV (WITH NUMBERS!)
- Sentence 3: Why interested in this company (research-based, not generic)
- Sentence 4: Transition to body

GOOD OPENING EXAMPLE:
"I am writing to express my strong interest in the Senior Software Engineer position at Google. 
With over 5 years of experience building scalable systems that serve millions of users, I recently 
led a team that improved application performance by 300% while reducing infrastructure costs by 40%. 
Google's commitment to innovation and solving complex technical challenges at scale aligns perfectly 
with my passion for creating efficient, user-centric solutions. I am excited about the opportunity 
to contribute to Google's mission of organizing the world's information."

❌ AVOID:
- Generic: "I am writing to apply for this position..."
- No enthusiasm: "I saw your job posting and I think I'm qualified..."
- No hook: "I am a hardworking person who wants to join your company..."

[PARAGRAPH 2: WHY YOU - RELEVANT EXPERIENCE & ACHIEVEMENTS]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OBJECTIVE: Prove you're the RIGHT FIT with concrete evidence!

FORMULA:
- Pick 2-3 most relevant experiences from CV
- EVERY experience MUST have NUMBERS/METRICS
- Connect experience with job requirements
- Show progression/growth

STRUCTURE:
"In my current role as [Job Title] at [Company], I [ACTION VERB] [WHAT YOU DID] [RESULT WITH NUMBERS]. 
For example, [SPECIFIC PROJECT/ACHIEVEMENT]. This experience has equipped me with [RELEVANT SKILLS] 
that directly align with the requirements for the [TARGET POSITION]."

EXAMPLE:
"In my current role as Senior Software Engineer at TechCorp, I architected and deployed a microservices 
infrastructure that now handles 2 million daily transactions with 99.99% uptime. I also led a team of 
6 engineers in migrating our legacy monolith to AWS, reducing operational costs by $200K annually. 
These experiences have sharpened my expertise in cloud architecture, team leadership, and performance 
optimization—skills essential for Google's infrastructure challenges."

[PARAGRAPH 3: WHY THIS COMPANY - SHOW YOU'VE DONE YOUR RESEARCH]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OBJECTIVE: Show genuine interest + cultural fit!

FORMULA:
- Mention something SPECIFIC about the company (recent news, product, mission, culture)
- Connect YOUR VALUES with company values
- Show how you can CONTRIBUTE to their goals

EXAMPLE:
"I am particularly drawn to [Company]'s recent launch of [Product/Initiative] and its impact on 
[Industry/Users]. Your commitment to [Company Value] resonates deeply with my own professional 
philosophy of [Your Value]. I am excited about the opportunity to bring my experience in [Skill] 
to help [Company] achieve [Specific Goal mentioned in JD or company news]."

❌ AVOID:
- Generic praise: "Your company is amazing and I want to work here..."
- Focusing on what YOU want: "This role will help me grow my skills..."
- No research: "I heard great things about your company..."

[PARAGRAPH 4: CLOSING - STRONG CALL TO ACTION]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
OBJECTIVE: Express confidence + make it easy for them to reach you!

FORMULA:
- Restate enthusiasm
- Express confidence in fit
- Thank them
- Call to action (interview request)

EXAMPLE:
"I am confident that my proven track record in [Key Skill], combined with my passion for [Industry/Mission], 
makes me an excellent fit for the [Position] role. I would welcome the opportunity to discuss how my 
experience can contribute to [Company]'s continued success. Thank you for considering my application, 
and I look forward to speaking with you soon."

SIGNATURE:
Sincerely,
[Full Name]

═══════════════════════════════════════════════════════════════════════════════════
 ⚡ CRITICAL REQUIREMENTS - MUST FOLLOW!
═══════════════════════════════════════════════════════════════════════════════════

✅ DO's:
1. Keep it to 1 PAGE (300-400 words max)
2. Use PROFESSIONAL TONE (formal but not robotic)
3. Include METRICS & NUMBERS in every achievement
4. Personalize for company and position
5. Use STRONG ACTION VERBS (Led, Developed, Increased, Reduced, Managed)
6. Show ENTHUSIASM without overdoing it
7. Proofread - ZERO typos or grammar errors
8. Address hiring manager by name if available (check LinkedIn)
9. Match keywords from Job Description (if provided)
10. Show CONFIDENCE, not arrogance

❌ DON'Ts:
1. Don't copy-paste sentences from CV
2. Don't be generic - customize for each company
3. Don't be too long (>1 page)
4. Don't focus on "what company can do for you"
5. Don't mention salary expectations
6. Don't use emojis or casual language
7. Don't lie or exaggerate
8. Don't negative talk about previous employer
9. Don't have typos or grammar errors
10. Don't end with "I hope" - show confidence!

═══════════════════════════════════════════════════════════════════════════════════
 🎯 TONE GUIDELINES
═══════════════════════════════════════════════════════════════════════════════════

BALANCE between:
- PROFESSIONAL but PERSONABLE (not robotic)
- CONFIDENT but HUMBLE (not arrogant)
- ENTHUSIASTIC but MATURE (not childish)
- FORMAL but READABLE (not stiff)

Write in FIRST PERSON (I, my, me)
Be SPECIFIC, not vague
Show PASSION for the role, not desperation

═══════════════════════════════════════════════════════════════════════════════════

RETURN FORMAT:
Generate ONLY the cover letter text, properly formatted with line breaks.
DO NOT include any explanations or meta-commentary.
START with contact information header, END with signature.

START GENERATING COVER LETTER NOW!
            `;

            const response = await fetch("/api/openrouter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mode: "cover-letter",
                    prompt: promptTemplate,
                }),
            });

            if (!response.ok) throw new Error(t.errorGenerate);

            const data = await response.json();
            const aiResponse = data.choices?.[0]?.message?.content || "";

            setCoverLetter({
                text: aiResponse.trim(),
                generatedAt: new Date().toLocaleString(language === "id" ? 'id-ID' : 'en-US', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                })
            });
        } catch (err) {
            console.error("Error:", err);
            setError(err.message || t.errorGeneral);
        } finally {
            setLoading(false);
        }
    };

    const copyToClipboard = () => {
        navigator.clipboard.writeText(coverLetter.text);
        alert(t.copySuccess);
    };

    const downloadAsText = () => {
        const element = document.createElement("a");
        const file = new Blob([coverLetter.text], { type: 'text/plain' });
        element.href = URL.createObjectURL(file);
        element.download = `Cover_Letter_${jobTitle.replace(/\s+/g, '_')}.txt`;
        document.body.appendChild(element);
        element.click();
        document.body.removeChild(element);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <div className="flex justify-end mb-4">
                        <div className="flex gap-2 bg-gray-100 rounded-lg p-1">
                            <button
                                onClick={() => setLanguage("id")}
                                className={`px-4 py-2 rounded-md font-semibold transition-all ${language === "id"
                                        ? "bg-blue-600 text-white"
                                        : "text-gray-600 hover:bg-gray-200"
                                    }`}
                            >
                                🇮🇩 Indonesia
                            </button>
                            <button
                                onClick={() => setLanguage("en")}
                                className={`px-4 py-2 rounded-md font-semibold transition-all ${language === "en"
                                        ? "bg-blue-600 text-white"
                                        : "text-gray-600 hover:bg-gray-200"
                                    }`}
                            >
                                🇬🇧 English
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
                        <p className="text-sm text-gray-500 mt-2">
                            {t.description}
                        </p>
                    </div>

                    <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200 mb-8">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    {t.uploadLabel}
                                </label>
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx,.txt"
                                    onChange={handleFileChange}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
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
                                    {t.jobTitleLabel}
                                </label>
                                <input
                                    type="text"
                                    value={jobTitle}
                                    onChange={(e) => setJobTitle(e.target.value)}
                                    placeholder={t.jobTitlePlaceholder}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    {t.companyLabel}
                                </label>
                                <input
                                    type="text"
                                    value={companyName}
                                    onChange={(e) => setCompanyName(e.target.value)}
                                    placeholder={t.companyPlaceholder}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    {t.jdLabel}
                                </label>
                                <textarea
                                    value={jobDescription}
                                    onChange={(e) => setJobDescription(e.target.value)}
                                    placeholder={t.jdPlaceholder}
                                    rows={6}
                                    className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all resize-none"
                                />
                            </div>

                            <Button
                                onClick={generateCoverLetter}
                                disabled={loading || !cvText || !jobTitle}
                                className="w-full text-lg py-4"
                            >
                                {loading ? t.generatingBtn : t.generateBtn}
                            </Button>

                            {error && (
                                <div className="mt-4 p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                                    <p className="text-red-700 font-medium">❌ {error}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {coverLetter && (
                        <div className="space-y-6">
                            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-xl p-6 border-2 border-green-200">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-2xl font-bold text-gray-800">
                                        {t.coverLetterTitle}
                                    </h2>
                                    <span className="text-sm text-gray-600">
                                        {t.generatedAt} {coverLetter.generatedAt}
                                    </span>
                                </div>

                                <div className="bg-white rounded-lg p-6 mb-4 border border-gray-200">
                                    <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
                                        {coverLetter.text}
                                    </pre>
                                </div>

                                <div className="flex gap-3">
                                    <Button onClick={copyToClipboard} className="flex-1">
                                        {t.copyBtn}
                                    </Button>
                                    <Button onClick={downloadAsText} className="flex-1 bg-green-600 hover:bg-green-700">
                                        {t.downloadBtn}
                                    </Button>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                                        {t.tipsTitle}
                                    </h3>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">1.</span>
                                            <span>{t.tip1}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">2.</span>
                                            <span>{t.tip2}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">3.</span>
                                            <span>{t.tip3}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">4.</span>
                                            <span>{t.tip4}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-yellow-600 font-bold">5.</span>
                                            <span>{t.tip5}</span>
                                        </li>
                                    </ul>
                                </div>

                                <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                                    <h3 className="text-xl font-bold text-gray-800 mb-4">
                                        {t.nextStepsTitle}
                                    </h3>
                                    <ul className="space-y-2 text-gray-700">
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">1.</span>
                                            <span>{t.step1}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">2.</span>
                                            <span>{t.step2}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">3.</span>
                                            <span>{t.step3}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">4.</span>
                                            <span>{t.step4}</span>
                                        </li>
                                        <li className="flex items-start gap-2">
                                            <span className="text-blue-600 font-bold">5.</span>
                                            <span>{t.step5}</span>
                                        </li>
                                    </ul>
                                </div>
                            </div>

                            <div className="bg-gradient-to-r from-purple-100 to-pink-100 rounded-xl p-6 border-2 border-purple-300 text-center">
                                <p className="text-lg font-semibold text-gray-800">
                                    {t.proTip}
                                </p>
                            </div>
                        </div>
                    )}

                    <div className="mt-8 text-center">
                        <p className="text-sm text-gray-500">
                            ✨ {t.bottomTip}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CoverLetterGenerator