# 🧠 SmartCV Analyzer

Aplikasi analisis CV berbasis AI menggunakan **React.js** (frontend) dan **Node.js + Express** (backend) dengan standar ATS profesional dari Fortune 500 companies.

---

## 🚀 Fitur Utama

- ✅ **Analisis CV Otomatis** - Sistem penilaian ATS dengan kriteria ketat (0-100)
- 🤖 **Validasi Dokumen** - Deteksi otomatis apakah file adalah CV yang valid
- 📊 **Score Breakdown** - Detail penilaian per kategori (Format, Kontak, Summary, Pengalaman, Pendidikan, Skills)
- 💡 **Rekomendasi Actionable** - Saran perbaikan spesifik dengan contoh before/after
- 🔒 **Keamanan API Key** - API key tersimpan aman di backend (tidak terekspos ke client)
- 🎯 **Panduan Lengkap** - Tutorial membuat CV ATS-friendly dengan contoh real
- 📱 **Responsive Design** - Antarmuka modern dengan Tailwind CSS

---

## 📁 Struktur Folder

```
smartcv-analyzer/
│
├── frontend/                    # React.js Application
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── CheckCVPage.jsx  # Main CV Analyzer Component
│   │   ├── App.jsx              # Root Component
│   │   ├── index.jsx            # Entry Point
│   │   └── index.css            # Tailwind CSS Config
│   ├── package.json
│   └── tailwind.config.js
│
├── backend/                     # Node.js + Express Server
│   ├── server.js                # Main Server File
│   ├── .env                     # Environment Variables (API Keys)
│   └── package.json
│
└── README.md                    # Documentation
```

---

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI Framework
- **Tailwind CSS** - Styling
- **Mammoth.js** - Extract text dari DOCX files
- **Lucide React** - Icons

### AI/ML
- **OpenRouter API** - Gateway untuk berbagai AI models
- **Mistral AI** - Model untuk analisis CV

---

## 📦 Instalasi

### 1. Clone Repository
```bash
git clone https://github.com/username/smartcv-analyzer.git
cd smartcv-analyzer
```

### 2. Setup Backend

```bash
cd backend
npm install
```


```
Jalankan server:
```bash
node server.js
```

Server akan berjalan di `http://localhost:5000`

### 3. Setup Frontend

```bash
cd frontend
npm install
```



Jalankan development server:
```bash
npm start
```

Frontend akan berjalan di `http://localhost:3000`

---

## 🎯 Cara Penggunaan

1. **Buka aplikasi** di browser (`http://localhost:3000`)
2. **Upload CV** (format: PDF, DOCX, atau TXT)
3. **Klik "Analisis dengan AI"** - sistem akan memproses CV Anda
4. **Lihat hasil analisis**:
   - Skor ATS (0-100)
   - Score breakdown per kategori
   - Masalah kritis yang harus diperbaiki
   - Kekuatan CV Anda
   - Area yang perlu ditingkatkan
   - Rekomendasi perbaikan dengan prioritas
   - Contoh before/after improvements
   - Tips optimasi keywords
5. **Perbaiki CV** berdasarkan rekomendasi
6. **Upload ulang** untuk tracking improvement

---

## 📊 Kriteria Penilaian ATS

Sistem menggunakan standar ketat dari Fortune 500 companies:

| Kategori | Bobot | Kriteria Utama |
|----------|-------|----------------|
| **Format & Struktur** | 20 poin | Format 1 kolom, heading jelas, bullet points konsisten |
| **Informasi Kontak** | 10 poin | Nama, email, telepon, LinkedIn, lokasi |
| **Professional Summary** | 15 poin | 2-4 kalimat dengan value proposition & angka |
| **Pengalaman Kerja** | 30 poin | Action Verb + Task + Result dengan metrics |
| **Pendidikan** | 10 poin | Degree, jurusan, universitas, tahun, GPA |
| **Skills** | 15 poin | 8-15 skills relevan, dikelompokkan |

### Penalti Berat:
- ❌ Tabel/grafik kompleks: **-15 poin**
- ❌ Tanpa metrics/angka: **-15 poin**
- ❌ Typo/grammar error: **-5 poin**
- ❌ CV > 2 halaman (fresh grad): **-10 poin**

### Scoring Range:
- **90-100**: EXCELLENT - CV level Fortune 500
- **75-89**: GOOD - CV bagus dengan minor issues
- **60-74**: FAIR - Butuh improvement signifikan
- **40-59**: POOR - Perlu rewrite
- **0-39**: CRITICAL - CV sangat buruk atau bukan CV

---

## 🔐 Keamanan

### ✅ Best Practices yang Dit