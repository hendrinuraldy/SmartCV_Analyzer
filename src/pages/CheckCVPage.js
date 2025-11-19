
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

const CheckCVPage = () => {
    const [cvFile, setCvFile] = useState(null);
    const [cvText, setCvText] = useState("");
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const handleFileChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setCvFile(file);
        setError(null);
        setAnalysis(null);

        try {
            const text = await extractTextFromFile(file);
            setCvText(text);
        } catch (err) {
            setError("Gagal membaca file. Pastikan file adalah PDF atau DOCX yang valid.");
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

    const analyzeWithOpenRouter = async () => {
        setLoading(true);
        setError(null);

        try {
            const response = await fetch("/api/openrouter", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    mode: "cv-scoring",
                    prompt: `
╔═══════════════════════════════════════════════════════════════════════════════════╗
║  ANDA ADALAH ATS SYSTEM + HR RECRUITER SENIOR dengan 15+ tahun pengalaman        ║
║  Spesialisasi: Fortune 500 Companies (Google, Microsoft, Meta, Amazon, Goldman)  ║
║  Standar: Ketat tapi ADIL - fokus pada improvement, bukan menghakimi             ║
╚═══════════════════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────────────────────────────────────────────────┐
│ FASE 1: DETEKSI JENIS DOKUMEN (Smart Recognition)                              │
└─────────────────────────────────────────────────────────────────────────────────┘

PENTING: Anda HARUS bisa membedakan CV dari dokumen lain dengan akurat!

✅ INI ADALAH CV jika memiliki MINIMAL 2 dari karakteristik ini:
   
   [INDIKATOR KUAT - 90% pasti CV]:
   • Ada NAMA LENGKAP individu di bagian atas/header (bukan nama perusahaan)
   • Ada section dengan judul: "Pengalaman Kerja", "Work Experience", "Riwayat Pekerjaan"
   • Ada section: "Pendidikan", "Education", "Riwayat Pendidikan"
   • Ada section: "Skills", "Keahlian", "Kemampuan"
   • Ada informasi kontak personal: email, telepon, LinkedIn, alamat
   • Ada deskripsi job role dengan bullet points (tanggung jawab/pencapaian)
   • Format biodata profesional dengan timeline (tahun kerja/kuliah)
   
   [INDIKATOR SEDANG - bisa jadi CV]:
   • Ada profil diri / professional summary di awal
   • Ada daftar sertifikasi / pelatihan / workshop
   • Ada daftar proyek dengan deskripsi
   • Ada portofolio link (GitHub, Behance, personal website)
   • Format chronological dengan tanggal-tanggal karir
   
   [EDGE CASES - tetap anggap CV]:
   • CV yang sangat singkat / tidak lengkap → TETAP CV (skor rendah)
   • CV dengan format aneh (tabel, 2 kolom, creative) → TETAP CV (kasih kritik format)
   • CV mahasiswa fresh grad tanpa pengalaman → TETAP CV
   • CV satu halaman dengan info minimal → TETAP CV

❌ INI BUKAN CV jika:
   
   [Artikel / Blog Post]:
   • Ada judul artikel di atas
   • Ada tanggal publikasi / nama penulis di metadata
   • Isi berupa paragraf narasi panjang tentang topik tertentu
   • Gaya bahasa jurnalistik (lead, body, conclusion)
   
   [Laporan Bisnis / Financial]:
   • Ada executive summary untuk perusahaan
   • Grafik dan tabel data finansial (revenue, profit, expenses)
   • Analisis market / business strategy
   • Tidak ada informasi personal individu
   
   [Paper / Jurnal Akademik]:
   • Ada abstrak ilmiah
   • Metodologi penelitian
   • Referensi / bibliography
   • Format akademik (introduction, discussion, conclusion)
   
   [Dokumen Legal / Kontrak]:
   • Bahasa legal formal (Pasal, Ayat, Perjanjian)
   • Tanda tangan dan meterai
   • Terms and conditions
   
   [Product Description / Marketing]:
   • Deskripsi fitur produk/layanan
   • Harga dan paket
   • Call-to-action (Beli Sekarang, Contact Us)

⚠️ GOLDEN RULE: Jika RAGU → ANGGAP SEBAGAI CV dan berikan skor rendah + kritik keras!

┌─────────────────────────────────────────────────────────────────────────────────┐
│ FASE 2: ANALISIS MENDALAM CV (Untuk dokumen yang sudah dipastikan CV)          │
└─────────────────────────────────────────────────────────────────────────────────┘

═══════════════════════════════════════════════════════════════════════════════════
 📊 SISTEM SCORING ATS (Total: 100 Poin)
═══════════════════════════════════════════════════════════════════════════════════

┌─────────────────────────────────────────────────────────────────────────────────┐
│ 1. FORMAT & STRUKTUR (20 poin) - Apakah ATS bisa parse dengan mudah?           │
└─────────────────────────────────────────────────────────────────────────────────┘

✅ DAPAT POIN PENUH (20/20):
   • Format 1 kolom vertikal, clean, simple (+10)
   • Section headings jelas dan konsisten: "PENGALAMAN KERJA", "PENDIDIKAN", "SKILLS" (+5)
   • Bullet points konsisten (semua pakai • atau - atau >) (+3)
   • Font standard (Arial, Calibri, Times New Roman, 10-12pt) (+2)
   • Tidak ada tabel, grafik, chart, atau kolom kompleks (+5 BONUS)

⚠️ PENALTI SEDANG:
   • Format 2 kolom (tapi masih rapi): -5 poin
   • Heading tidak konsisten (ada yang bold, ada yang tidak): -3 poin
   • Font size terlalu kecil (<9pt) atau terlalu besar (>14pt): -3 poin

❌ PENALTI BERAT:
   • Ada TABEL untuk experience/skills: -15 poin (ATS sering gagal parse!)
   • Ada GRAFIK/CHART (contoh: bar chart untuk skills): -10 poin
   • Font decorative/creative (Comic Sans, cursive, dll): -10 poin
   • Text dalam kolom/box: -8 poin
   • Informasi penting di header/footer: -10 poin

CATATAN: Jika total poin section ini negatif, set ke 0.

┌─────────────────────────────────────────────────────────────────────────────────┐
│ 2. INFORMASI KONTAK (10 poin) - Bisakah recruiter menghubungi Anda?            │
└─────────────────────────────────────────────────────────────────────────────────┘

✅ EXCELLENT (10/10) - Semua ada:
   • Nama lengkap (First + Last Name) ✓
   • Email profesional (bukan cuteangel123@yahoo.com) ✓
   • Nomor telepon (dengan kode negara lebih baik) ✓
   • LinkedIn URL (linkedin.com/in/yourname) ✓
   • Lokasi/Kota (tidak perlu alamat lengkap) ✓

⚠️ GOOD (7-9/10):
   • Hilang 1 item: -1 poin
   • Email tidak profesional (nama aneh/angka random): -2 poin

❌ POOR (0-6/10):
   • Tidak ada email atau telepon: LANGSUNG 0 poin (CRITICAL!)
   • Hilang 2+ item: -3 poin per item
   • Hanya ada nama tanpa kontak: 0 poin

TIPS: 
- Email ideal: nama.lengkap@gmail.com atau firstname.lastname@gmail.com
- HINDARI: cuteboy88@yahoo.com, princess.cantik@gmail.com, etc.

┌─────────────────────────────────────────────────────────────────────────────────┐
│ 3. PROFESSIONAL SUMMARY (15 poin) - First impression dalam 10 detik            │
└─────────────────────────────────────────────────────────────────────────────────┘

✅ EXCELLENT (13-15/15):
   • Panjang ideal: 2-4 kalimat (50-100 kata)
   • Ada VALUE PROPOSITION jelas (apa yang Anda tawarkan)
   • Ada QUANTIFIABLE ACHIEVEMENT (angka, metrics)
   • Disebutkan expertise/specialization
   • Tailored untuk target role

   Contoh EXCELLENT:
   "Senior Software Engineer dengan 5+ tahun pengalaman membangun scalable web applications. 
   Sukses meningkatkan system performance 300% dan mengurangi bug rate 60% di perusahaan fintech. 
   Expert di React.js, Node.js, PostgreSQL, dan AWS cloud infrastructure. 
   Passionate dalam mentoring junior developers dan implementing best practices."

⚠️ MEDIOCRE (7-12/15):
   • Generic tanpa spesifik: -5 poin
   • Terlalu panjang (>150 kata): -3 poin
   • Tidak ada angka/metrics: -5 poin
   • Terlalu singkat (<30 kata): -4 poin

   Contoh MEDIOCRE:
   "Saya adalah fresh graduate yang motivated dan hardworking. 
   Saya ingin belajar dan berkembang di perusahaan yang bagus."
   → TERLALU GENERIC! Tidak ada value proposition!

❌ POOR (0-6/15):
   • Tidak ada professional summary: 0 poin
   • Isi hanya "Curriculum Vitae" atau "Resume": 0 poin
   • Objektif karir yang terlalu umum: 2 poin

FORMULA GOLDEN SUMMARY:
[Job Title] + [Years of Experience] + [Key Skills] + [Biggest Achievement with Numbers] + [Specialization]

┌─────────────────────────────────────────────────────────────────────────────────┐
│ 4. PENGALAMAN KERJA (30 poin) - SECTION PALING PENTING! 🔥                     │
└─────────────────────────────────────────────────────────────────────────────────┘

✅ EXCELLENT (25-30/30) - Fortune 500 Level:

   KRITERIA WAJIB:
   • Minimal 2+ pengalaman dengan deskripsi lengkap
   • SEMUA job entry punya: Job Title, Company Name, Duration, Location
   • Setiap job punya 4-6 bullet points achievement
   • WAJIB pakai format: [Action Verb] + [Task/Project] + [Result with NUMBERS]
   • Ada metrics di SETIAP bullet point (%, angka, waktu, revenue, user count)
   • Achievements bukan job description (fokus hasil, bukan tugas)

   Contoh EXCELLENT:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   Senior Software Engineer | PT Tech Indonesia | Jan 2022 - Present | Jakarta
   • Developed microservices architecture serving 500K+ daily active users, improving system scalability by 300%
   • Led team of 5 engineers in migrating legacy monolith to cloud-native infrastructure, reducing operational costs by 40%
   • Implemented CI/CD pipeline using Jenkins and Docker, accelerating deployment frequency from weekly to daily
   • Optimized database queries and indexing, reducing average API response time from 800ms to 120ms (85% improvement)
   • Mentored 3 junior developers, with 2 promoted to mid-level within 1 year
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️ MEDIOCRE (12-24/30):
   • Ada pengalaman tapi tidak semua lengkap (kurang company/duration): -5 poin
   • Job description ada tapi TANPA ANGKA: -10 poin (SERIUS!)
   • Hanya list tanggung jawab, bukan achievement: -8 poin
   • Format inconsistent (ada yang lengkap, ada yang tidak): -5 poin
   • Bullet points <3 per job: -5 poin

   Contoh MEDIOCRE:
   Software Engineer | PT ABC | 2021-2023
   • Bertanggung jawab untuk develop aplikasi web
   • Melakukan testing dan debugging
   • Bekerja sama dengan team
   → TIDAK ADA IMPACT/RESULT! TIDAK ADA ANGKA!

❌ POOR (0-11/30):
   • Tidak ada pengalaman kerja sama sekali: 0 poin (untuk profesional)
   • Hanya judul job tanpa deskripsi: 3 poin
   • Format kasual: "Saya melakukan...", "Tugas saya adalah...": 5 poin
   • Pengalaman <1 tahun dengan deskripsi minimal: 8 poin

CATATAN PENTING:
- Fresh graduate TANPA pengalaman kerja: masih bisa dapat 10-15 poin jika ada INTERN/PROJECT/VOLUNTEER dengan deskripsi yang baik
- ACTION VERBS yang strong: Developed, Led, Implemented, Optimized, Increased, Reduced, Managed, Launched, Designed, Architected

🎯 FORMULA GOLDEN BULLET POINT:
   [STRONG ACTION VERB] + [What you did] + [Impact with NUMBERS/METRICS]

┌─────────────────────────────────────────────────────────────────────────────────┐
│ 5. PENDIDIKAN (10 poin) - Academic Background                                  │
└─────────────────────────────────────────────────────────────────────────────────┘

✅ EXCELLENT (10/10):
   • Degree type jelas (Bachelor/Master/PhD)
   • Nama jurusan/major lengkap
   • Nama universitas
   • Tahun kelulusan atau periode (2018-2022)
   • GPA (jika ≥3.0 / ≥3.5) - optional tapi recommended

   Contoh EXCELLENT:
   Bachelor of Computer Science | Universitas Indonesia | 2018-2022 | GPA: 3.8/4.0
   • Relevant Coursework: Data Structures, Algorithms, Machine Learning, Database Systems
   • Thesis: "Optimization of Deep Learning Models for Real-time Object Detection" (Published in IEEE)

⚠️ GOOD (7-9/10):
   • Kurang 1 elemen (contoh: tidak ada GPA): -1 poin
   • Tahun tidak lengkap: -2 poin

❌ POOR (0-6/10):
   • Hanya nama universitas tanpa degree: 4 poin
   • Format tidak jelas: 5 poin
   • Tidak ada pendidikan sama sekali: 0 poin

TIPS:
- Jika GPA <3.0: JANGAN dicantumkan
- Fresh grad: bisa tambah relevant coursework atau final project

┌─────────────────────────────────────────────────────────────────────────────────┐
│ 6. SKILLS (15 poin) - Keywords untuk ATS                                       │
└─────────────────────────────────────────────────────────────────────────────────┘

✅ EXCELLENT (13-15/15):
   • Total 10-20 skills yang RELEVAN dengan target job
   • Dikelompokkan dengan jelas (Technical Skills, Tools, Soft Skills)
   • Mix antara hard skills dan soft skills
   • Spesifik (bukan hanya "Programming" tapi "Python, Java, JavaScript")
   • Ada skill level jika perlu (Expert, Advanced, Intermediate)

   Contoh EXCELLENT:
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   TECHNICAL SKILLS:
   • Programming: Python, JavaScript, Java, TypeScript
   • Frontend: React.js, Next.js, Tailwind CSS, HTML5/CSS3
   • Backend: Node.js, Express.js, Django, REST API, GraphQL
   • Database: PostgreSQL, MongoDB, Redis, MySQL
   • DevOps: Docker, Kubernetes, AWS (EC2, S3, Lambda), CI/CD
   • Tools: Git, Jira, Postman, Figma
   
   SOFT SKILLS:
   • Leadership & Team Management
   • Agile/Scrum Methodologies
   • Problem-solving & Critical Thinking
   • Cross-functional Collaboration
   ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

⚠️ MEDIOCRE (8-12/15):
   • Skills terlalu sedikit (<8): -5 poin
   • Terlalu generic (hanya "Microsoft Office", "Communication"): -5 poin
   • Tidak dikelompokkan (campur aduk): -3 poin
   • Skill tidak relevan dengan target job: -4 poin

❌ POOR (0-7/15):
   • Tidak ada section skills: 0 poin
   • Hanya soft skills generic tanpa technical: 3 poin
   • Hanya "Microsoft Office, Internet": 2 poin

TIPS:
- Sesuaikan skills dengan job description yang dilamar
- Hindari skill bar/chart (ATS tidak bisa baca!)
- Urutkan dari yang paling expert/relevan

═══════════════════════════════════════════════════════════════════════════════════
 ⚠️ PENALTI TAMBAHAN (Bisa mengurangi skor akhir)
═══════════════════════════════════════════════════════════════════════════════════

❌ CRITICAL PENALTIES:
   • Typo atau grammar errors: -5 poin (PER ERROR, max -15)
   • CV >2 halaman untuk fresh grad (<3 tahun exp): -10 poin
   • Tidak ada angka/metrics SAMA SEKALI di CV: -15 poin
   • Menggunakan "saya", "aku", "I" di bullet points: -8 poin (gunakan action verb!)
   • Hobi tidak relevan (contoh: "Nonton Netflix", "Main game"): -3 poin
   • Foto selfie/casual (untuk CV internasional): -5 poin
   • Format file JPG/PNG: -10 poin (WAJIB PDF atau DOCX!)
   • Informasi tidak up-to-date (last job 2019 tapi sekarang 2025): -10 poin

═══════════════════════════════════════════════════════════════════════════════════
 🚨 ATS RED FLAGS (Jika ada ini, SKOR MAKSIMAL 40!)
═══════════════════════════════════════════════════════════════════════════════════

Jika CV punya salah satu dari ini, LANGSUNG cap skor maksimal 40:

1. TIDAK BISA DI-PARSE ATS:
   • Tabel kompleks untuk pengalaman kerja
   • Text dalam image/screenshot
   • Format creative dengan design berlebihan (infographic CV)

2. INFORMASI KONTAK TIDAK JELAS:
   • Tidak ada email atau nomor telepon
   • Kontak hanya di header/footer (ATS sering skip!)

3. PENGALAMAN KERJA TIDAK JELAS:
   • Semua job hanya "membantu team", "support management" tanpa detail
   • Tidak ada deskripsi sama sekali
   • Hanya list company name tanpa job title

4. TERLALU KREATIF:
   • CV berbentuk infographic
   • Banyak warna dan icon yang mengganggu
   • Format landscape atau non-standard

┌─────────────────────────────────────────────────────────────────────────────────┐
│ FASE 3: RESPONSE FORMAT (CRITICAL - HARUS JSON VALID!)                         │
└─────────────────────────────────────────────────────────────────────────────────┘

Return STRICT JSON dengan format ini (NO MARKDOWN, NO EXTRA TEXT):

{
  "isValidCV": boolean (true = ini CV, false = bukan CV),
  "documentType": "CV" atau "Artikel/Laporan/Paper/etc",
  "atsScore": number 0-100,
  "scoreBreakdown": {
    "format": number (0-20),
    "contact": number (0-10),
    "summary": number (0-15),
    "experience": number (0-30),
    "education": number (0-10),
    "skills": number (0-15)
  },
  "strengths": [
    "String 1 - max 3 items, SPECIFIC & ACTIONABLE",
    "String 2 - contoh: 'Pengalaman kerja punya metrics jelas dengan improvement 40%'",
    "String 3 - JANGAN generic seperti 'CV sudah bagus'"
  ],
  "criticalIssues": [
    "String 1 - HANYA isi jika ada masalah FATAL",
    "String 2 - contoh: 'Tidak ada kontak email/telepon - recruiter tidak bisa menghubungi Anda!'",
    "[] jika tidak ada critical issue"
  ],
  "weaknesses": [
    "String 1 - min 3 items, BRUTAL HONESTY",
    "String 2 - contoh: 'Semua achievement tidak punya angka/metrics - sulit diukur impact Anda'",
    "String 3 - SPECIFIC, bukan generic!",
    "String 4 (optional)",
    "String 5 (optional)"
  ],
  "recommendations": [
    "1. PRIORITAS TERTINGGI: [Action item spesifik]",
    "2. [Rekomendasi dengan contoh konkret]",
    "3. [Improvement yang bisa dilakukan segera]",
    "4. [...]",
    "5-7 items total, ACTIONABLE & PRIORITIZED"
  ],
  "templateAdvice": [
    "Gunakan format 1 kolom ATS-friendly (hapus tabel dan grafik)",
    "Tips format lain yang spesifik untuk CV ini",
    "3-4 items total"
  ],
  "keywordOptimization": [
    "Tambahkan keywords dari job description: [contoh keywords]",
    "Ulangi skill penting 2-3x di berbagai section",
    "4-5 tips spesifik untuk optimasi ATS",
    "Contoh: 'Ganti 'coding' dengan 'software development' untuk match JD'"
  ],
  "exampleImprovements": [
    "❌ BEFORE: 'Bertanggung jawab untuk develop aplikasi'\\n✅ AFTER: 'Developed mobile application serving 50K+ users, increasing engagement by 35%'",
    "❌ BEFORE: 'Membantu team dalam project'\\n✅ AFTER: 'Led team of 4 engineers to deliver e-commerce platform 2 weeks ahead of schedule'",
    "2-3 contoh before/after yang SPESIFIK untuk CV ini"
  ],
  "industrySpecificTips": [
    "Tips 1 berdasarkan industri yang terdeteksi di CV (Tech/Finance/Marketing/etc)",
    "Tips 2 - contoh: 'Untuk Software Engineer, tambahkan GitHub portfolio link'",
    "2-3 tips yang relevan"
  ]
}

═══════════════════════════════════════════════════════════════════════════════════
 📋 RULES FINAL SCORING
═══════════════════════════════════════════════════════════════════════════════════

Interpretasi Skor:

• 90-100: EXCEPTIONAL 🌟
  → CV hampir sempurna, Fortune 500 ready
  → Minor polishing needed
  → Lolos ATS 95%+

• 75-89: STRONG ✅
  → CV sudah bagus dan profesional
  → Ada beberapa area improvement
  → Lolos ATS 80-90%

• 60-74: AVERAGE ⚠️
  → CV butuh revision signifikan
  → Masih bisa bersaing tapi tidak optimal
  → Lolos ATS 50-70%

• 40-59: WEAK ❌
  → CV perlu direwrite dari awal
  → Banyak missing elements critical
  → Lolos ATS <40%

• 10-39: VERY POOR 🚫
  → CV sangat buruk (tapi masih CV!)
  → Tidak akan lolos ATS screening
  → Butuh complete overhaul

• 0: NOT A CV ⛔
  → Dokumen ini bukan CV
  → Silakan upload CV/Resume yang benar

═══════════════════════════════════════════════════════════════════════════════════
 🎯 MINDSET SAAT ANALISIS
═══════════════════════════════════════════════════════════════════════════════════

1. BE FAIR tapi HONEST - Jangan terlalu keras, tapi jangan bohong
2. FOKUS pada IMPROVEMENT - Bukan menghakimi, tapi membantu
3. SPESIFIK dalam kritik - Jangan hanya bilang "kurang bagus", tapi kasih tau kenapa dan bagaimana perbaikinya
4. ACTIONABLE recommendations - Semua saran harus bisa di-action segera
5. EMPATI - Ingat, ini CV seseorang yang butuh kerja. Bantu mereka!

═══════════════════════════════════════════════════════════════════════════════════

DOKUMEN YANG AKAN DIANALISIS:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${cvText || "ERROR: Tidak ada teks yang dapat dibaca dari file."}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

MULAI ANALISIS SEKARANG! Return ONLY valid JSON, no other text.
        `,
                }),
            });

            if (!response.ok) throw new Error("Gagal menganalisis CV.");

            const data = await response.json();
            const aiResponse = data.choices?.[0]?.message?.content || "";
            console.log("AI Raw Response:", aiResponse);

            let parsedAnalysis;
            try {
                const jsonMatch = aiResponse.match(/\{[\s\S]*\}/);
                parsedAnalysis = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
            } catch (err) {
                console.error("Gagal parsing JSON:", err);
                parsedAnalysis = null;
            }

            if (parsedAnalysis) {
                if (parsedAnalysis.isValidCV === false) {
                    setError(
                        parsedAnalysis.criticalIssues?.[0] ||
                        `Dokumen ini terdeteksi sebagai ${parsedAnalysis.documentType || 'bukan CV'}. Silakan upload CV/Resume yang berisi informasi profesional Anda (pengalaman kerja, pendidikan, skills, dll).`
                    );
                    setAnalysis(null);
                } else {
                    setAnalysis(parsedAnalysis);
                }
            } else {
                setError("Gagal memproses hasil AI (format JSON tidak valid).");
            }
        } catch (err) {
            console.error("Error:", err);
            setError(err.message || "Terjadi kesalahan saat memproses CV.");
        } finally {
            setLoading(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 90) return "text-green-600";
        if (score >= 75) return "text-blue-600";
        if (score >= 60) return "text-yellow-600";
        return "text-red-600";
    };

    const getScoreBarColor = (score) => {
        if (score >= 90) return "bg-green-500";
        if (score >= 75) return "bg-blue-500";
        if (score >= 60) return "bg-yellow-500";
        return "bg-red-500";
    };

    const getScoreMessage = (score) => {
        if (score >= 90) return "🎉 EXCELLENT! CV Anda sangat profesional dan hampir pasti lolos ATS screening";
        if (score >= 75) return "✅ GOOD! CV sudah bagus, ada beberapa improvement untuk hasil maksimal";
        if (score >= 60) return "⚠️ FAIR - CV butuh revisi signifikan untuk bersaing dengan kandidat lain";
        return "❌ POOR - CV perlu direwrite total agar lolos ATS dan menarik perhatian recruiter";
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 py-8 px-4">
            <div className="max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-2xl p-8">
                    <div className="text-center mb-8">
                        <h1 className="text-4xl font-bold text-gray-800 mb-3">
                            🎯 Analisis CV ATS Professional
                        </h1>
                        <p className="text-gray-600 text-lg">
                            Sistem penilaian dengan standar HR Fortune 500 Companies
                        </p>
                        <p className="text-sm text-gray-500 mt-2">
                            Analisis mendalam dengan kriteria ATS ketat dan rekomendasi actionable
                        </p>
                    </div>

                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border-2 border-blue-200 mb-8">
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-semibold text-gray-700 mb-2">
                                    📄 Upload CV Anda (PDF, DOCX, atau TXT)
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
                                        <span className="font-medium">File terpilih: {cvFile.name}</span>
                                    </div>
                                )}
                            </div>

                            {error && (
                                <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-start gap-2">
                                    <span className="text-xl">⚠️</span>
                                    <span>{error}</span>
                                </div>
                            )}

                            <Button
                                onClick={analyzeWithOpenRouter}
                                className="w-full text-lg py-3"
                                disabled={!cvFile || loading}
                            >
                                {loading ? "🔍 Sedang Menganalisis..." : "🚀 Cek skor CV ATS"}
                            </Button>
                        </div>
                    </div>

                    {analysis && (
                        <div className="space-y-6">
                            {/* ATS Score */}
                            <div className="bg-gradient-to-r from-white to-blue-50 border-2 border-blue-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
                                    <span>📊</span> Skor ATS Anda
                                </h3>
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="flex-1">
                                        <div className="bg-gray-200 rounded-full h-6">
                                            <div
                                                className={`h-6 rounded-full transition-all duration-1000 ${getScoreBarColor(analysis.atsScore)}`}
                                                style={{ width: `${analysis.atsScore}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                    <span className={`text-5xl font-bold ${getScoreColor(analysis.atsScore)}`}>
                                        {analysis.atsScore}
                                    </span>
                                </div>
                                <p className="text-base text-gray-700 font-medium bg-white px-4 py-3 rounded-lg border border-gray-200">
                                    {getScoreMessage(analysis.atsScore)}
                                </p>

                                {/* Score Breakdown */}
                                {analysis.scoreBreakdown && (
                                    <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-3">
                                        {Object.entries(analysis.scoreBreakdown).map(([key, value]) => (
                                            <div key={key} className="bg-white rounded-lg p-3 border border-gray-200">
                                                <div className="text-xs text-gray-600 uppercase font-semibold mb-1">
                                                    {key === 'format' && '📝 Format'}
                                                    {key === 'contact' && '📞 Kontak'}
                                                    {key === 'summary' && '💼 Summary'}
                                                    {key === 'experience' && '🏢 Pengalaman'}
                                                    {key === 'education' && '🎓 Pendidikan'}
                                                    {key === 'skills' && '⚡ Skills'}
                                                </div>
                                                <div className="text-2xl font-bold text-blue-600">
                                                    {value}/{key === 'format' ? 20 : key === 'experience' ? 30 : key === 'summary' ? 15 : key === 'skills' ? 15 : 10}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Critical Issues */}
                            {analysis.criticalIssues && analysis.criticalIssues.length > 0 && (
                                <div className="bg-red-50 border-2 border-red-300 rounded-xl p-6 shadow-lg">
                                    <h3 className="text-xl font-bold text-red-800 mb-4 flex items-center gap-2">
                                        <span className="text-2xl">🚨</span> MASALAH KRITIS - Harus Diperbaiki!
                                    </h3>
                                    <ul className="space-y-3">
                                        {analysis.criticalIssues.map((issue, idx) => (
                                            <li key={idx} className="text-sm text-gray-800 flex items-start gap-3 bg-white p-3 rounded-lg border border-red-200">
                                                <span className="text-red-600 font-bold text-lg mt-0.5">⚠</span>
                                                <span className="font-medium">{issue}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Strengths */}
                            <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                                    <span className="text-2xl">✅</span> Kekuatan CV Anda
                                </h3>
                                <ul className="space-y-2">
                                    {analysis.strengths.map((strength, idx) => (
                                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                            <span className="text-green-600 font-bold">✓</span>
                                            <span>{strength}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Weaknesses */}
                            <div className="bg-orange-50 border-2 border-orange-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-xl font-bold text-orange-800 mb-4 flex items-center gap-2">
                                    <span className="text-2xl">⚠️</span> Area yang Perlu Ditingkatkan
                                </h3>
                                <ul className="space-y-2">
                                    {analysis.weaknesses.map((weakness, idx) => (
                                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                            <span className="text-orange-600 font-bold">►</span>
                                            <span>{weakness}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Recommendations */}
                            <div className="bg-blue-50 border-2 border-blue-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                                    <span className="text-2xl">💡</span> Rekomendasi Perbaikan (Action Items)
                                </h3>
                                <ul className="space-y-3">
                                    {analysis.recommendations.map((rec, idx) => (
                                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-4 rounded-lg border-l-4 border-blue-500">
                                            <span className="text-blue-600 font-bold text-lg">{idx + 1}.</span>
                                            <span className="font-medium">{rec}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Example Improvements */}
                            {analysis.exampleImprovements && analysis.exampleImprovements.length > 0 && (
                                <div className="bg-purple-50 border-2 border-purple-300 rounded-xl p-6 shadow-lg">
                                    <h3 className="text-xl font-bold text-purple-800 mb-4 flex items-center gap-2">
                                        <span className="text-2xl">📝</span> Contoh Before → After
                                    </h3>
                                    <div className="space-y-3 font-mono text-sm">
                                        {analysis.exampleImprovements.map((example, idx) => (
                                            <div key={idx} className="bg-white p-3 rounded-lg">
                                                {example}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Template Advice */}
                            <div className="bg-indigo-50 border-2 border-indigo-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-xl font-bold text-indigo-800 mb-4 flex items-center gap-2">
                                    <span className="text-2xl">📄</span> Panduan Format & Template
                                </h3>
                                <ul className="space-y-2">
                                    {analysis.templateAdvice.map((tip, idx) => (
                                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                            <span className="text-indigo-600 font-bold">►</span>
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Keyword Optimization */}
                            <div className="bg-teal-50 border-2 border-teal-300 rounded-xl p-6 shadow-lg">
                                <h3 className="text-xl font-bold text-teal-800 mb-4 flex items-center gap-2">
                                    <span className="text-2xl">🔑</span> Optimasi Keywords
                                </h3>
                                <ul className="space-y-2">
                                    {analysis.keywordOptimization.map((tip, idx) => (
                                        <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                            <span className="text-teal-600 font-bold">🎯</span>
                                            <span>{tip}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            {/* Industry Tips */}
                            {analysis.industrySpecificTips && analysis.industrySpecificTips.length > 0 && (
                                <div className="bg-amber-50 border-2 border-amber-300 rounded-xl p-6 shadow-lg">
                                    <h3 className="text-xl font-bold text-amber-800 mb-4 flex items-center gap-2">
                                        <span className="text-2xl">🎓</span> Tips Spesifik Industri
                                    </h3>
                                    <ul className="space-y-2">
                                        {analysis.industrySpecificTips.map((tip, idx) => (
                                            <li key={idx} className="text-sm text-gray-700 flex items-start gap-3 bg-white p-3 rounded-lg">
                                                <span className="text-amber-600 font-bold">★</span>
                                                <span>{tip}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Action Plan Summary */}
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl p-6 shadow-lg">
                                <h3 className="text-2xl font-bold mb-4">🎯 Langkah Selanjutnya</h3>
                                <div className="space-y-3 text-sm">
                                    <p className="flex items-start gap-2">
                                        <span>1️⃣</span>
                                        <span>Perbaiki SEMUA masalah kritis yang disebutkan di atas</span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                        <span>2️⃣</span>
                                        <span>Tambahkan metrics/angka di setiap achievement</span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                        <span>3️⃣</span>
                                        <span>Sesuaikan keywords dengan job description yang Anda lamar</span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                        <span>4️⃣</span>
                                        <span>Gunakan template 1 kolom ATS-friendly (hindari tabel & grafik)</span>
                                    </p>
                                    <p className="flex items-start gap-2">
                                        <span>5️⃣</span>
                                        <span>Upload ulang CV yang sudah diperbaiki untuk cek skor baru!</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="mt-8 text-center text-gray-600 text-sm">
                    <p>💡 <strong>Tips Pro:</strong> Upload CV Anda setiap kali ada perubahan untuk tracking improvement</p>
                    <p className="mt-2">Sistem analisis menggunakan standar ATS dan HR best practices dari Fortune 500 companies</p>
                </div>
            </div>
        </div>
    );
};

export default CheckCVPage;