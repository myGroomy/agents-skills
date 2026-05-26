# Kustomisasi Skill DOCX untuk Format Akademik Indonesia

Dokumen ini menjelaskan kustomisasi yang telah ditambahkan ke skill DOCX untuk mendukung pembuatan dokumen akademik dengan format standar Indonesia.

## Ringkasan Kustomisasi

Skill DOCX telah dikustomisasi untuk mendukung format akademik Indonesia dengan fitur-fitur berikut:

### 1. ✅ Kustomisasi Tata Letak (Page Setup)

**Margin Khusus (Aturan 4-3-3-3)**
- Kiri: 4 cm (2268 DXA) - untuk ruang penjilidan
- Atas, Kanan, Bawah: 3 cm (1701 DXA)
- Ukuran Kertas: A4 (11906 x 16838 DXA)
- Content Width: 7937 DXA

**Lokasi dalam SKILL.md:**
- Section: "Indonesian Academic Format (Format Akademik Indonesia)"
- Setelah section "Page Size"

### 2. ✅ Kustomisasi Tipografi (Styles)

**Font Settings:**
- Font Family: Times New Roman (standar akademik)
- Font Size: 12pt (24 half-points) untuk body text
- Font Size: 14pt (28 half-points) untuk BAB
- Font Color: #000000 (Hitam pekat)

**Lokasi dalam SKILL.md:**
- Section: "Indonesian Academic Typography (Tipografi Akademik Indonesia)"
- Setelah section "Styles (Override Built-in Headings)"

### 3. ✅ Kustomisasi Paragraf dan Spasi

**Alignment & Spacing:**
- Justification: BOTH/Justify (rata kiri-kanan)
- Line Spacing: 1.5 spasi (360 DXA) - standar akademik
- Indentasi: 1 cm (720 DXA) pada baris pertama paragraf

**Lokasi dalam SKILL.md:**
- Terintegrasi dalam section "Indonesian Academic Typography"
- Contoh implementasi lengkap dengan paragraph styles

### 4. ✅ Kustomisasi Struktur Heading (Navigasi)

**Hierarki Heading:**
- **BAB (Heading 1)**: Bold + All Caps + Center + Level 0
  - Contoh: "BAB I PENDAHULUAN"
- **Sub-bab Level 1 (Heading 2)**: Bold + Left + Level 1
  - Contoh: "1.1 Latar Belakang"
- **Sub-bab Level 2 (Heading 3)**: Bold + Left + Level 2
  - Contoh: "1.1.1 Konteks Penelitian"

**Table of Contents:**
- Fitur TableOfContents aktif dengan hyperlink
- Outline levels sudah dikonfigurasi (0, 1, 2)

**Lokasi dalam SKILL.md:**
- Section: "Indonesian Academic Typography"
- Contoh lengkap dengan 3 level heading

### 5. ✅ Kustomisasi Elemen Pendukung

#### Header & Footer
**Penomoran Halaman Otomatis:**
- Bagian awal: Angka Romawi (i, ii, iii, ...) untuk Abstrak, Daftar Isi, dll
- Bagian isi: Angka Arab (1, 2, 3, ...) untuk BAB I, II, III, dst

**Lokasi dalam SKILL.md:**
- Section: "Indonesian Academic Headers/Footers"
- Contoh implementasi dengan `NumberFormat.LOWER_ROMAN` dan `NumberFormat.DECIMAL`

#### Footnotes
**Format Sitasi Akademik:**
- Font: Times New Roman 10pt (20 half-points)
- Spacing: Single (240 DXA)
- Format: Nama Penulis, *Judul Buku* (Kota: Penerbit, Tahun), hlm. XX
- Support untuk "Ibid." (italic)

**Lokasi dalam SKILL.md:**
- Section: "Indonesian Academic Footnotes"
- Contoh lengkap dengan format sitasi Indonesia

#### Tabel
**Gaya Tabel Akademik Modern:**
- Width: 100% content width (7937 DXA untuk A4)
- Border: Hanya garis horizontal (atas dan bawah)
- Tanpa garis vertikal (sesuai gaya jurnal modern)
- Judul tabel di atas (centered, bold)
- Sumber tabel di bawah (left-aligned, italic)

**Lokasi dalam SKILL.md:**
- Section: "Indonesian Academic Tables"
- Contoh implementasi lengkap dengan caption dan source

## File-File Baru yang Ditambahkan

### 1. Script Template Generator
**File:** `docx/scripts/templates/academic_indonesia.js`

**Fungsi:**
- Generate template dokumen akademik Indonesia lengkap
- Sudah include halaman judul, abstrak, daftar isi, BAB I-III
- Contoh tabel akademik dengan format yang benar
- Penomoran halaman otomatis (romawi dan arab)

**Cara Penggunaan:**
```bash
node scripts/templates/academic_indonesia.js output.docx
```

**Fitur:**
- Konstanta `ACADEMIC_FORMAT` untuk semua nilai DXA
- Function `createAcademicStyles()` untuk style definitions
- Function `createAcademicTable()` untuk tabel tanpa garis vertikal
- Function `createAcademicDocument()` untuk dokumen lengkap
- Dapat di-import sebagai module untuk digunakan di script lain

### 2. Dokumentasi Referensi Lengkap
**File:** `docx/references/indonesian_academic_format.md`

**Isi:**
- Panduan lengkap format akademik Indonesia
- Penjelasan detail setiap elemen (margin, font, spacing, dll)
- Contoh kode untuk setiap komponen
- Struktur dokumen lengkap (urutan bagian)
- Checklist format untuk validasi
- Tips dan best practices
- Troubleshooting masalah umum

**Sections:**
1. Kustomisasi Tata Letak
2. Kustomisasi Tipografi
3. Kustomisasi Paragraf dan Spasi
4. Kustomisasi Struktur Heading
5. Elemen Pendukung (Header, Footer, Footnotes, Tabel, Gambar)
6. Struktur Dokumen Lengkap
7. Checklist Format
8. Template Generator
9. Tips dan Best Practices
10. Troubleshooting

## Perubahan pada SKILL.md

### 1. Updated Description (Frontmatter)
Ditambahkan trigger keywords untuk dokumen akademik Indonesia:
- 'skripsi', 'tesis', 'laporan penelitian', 'karya ilmiah', 'makalah'
- 'margin 4-3-3-3', 'Times New Roman 12pt', 'spasi 1.5', 'justify'
- 'format akademik Indonesia'

### 2. New Sections Added
- "Indonesian Academic Format (Format Akademik Indonesia)" - setelah Page Size
- "Indonesian Academic Typography" - setelah Styles
- "Indonesian Academic Tables" - setelah Tables
- "Indonesian Academic Headers/Footers" - setelah Headers/Footers
- "Indonesian Academic Footnotes" - setelah Footnotes
- "Indonesian Academic Format Reference" - di bagian Dependencies

### 3. Enhanced Examples
Semua section baru dilengkapi dengan:
- Penjelasan dalam Bahasa Indonesia
- Contoh kode lengkap dan siap pakai
- Referensi nilai DXA yang akurat
- Komentar yang jelas

## Cara Menggunakan Kustomisasi

### Opsi 1: Gunakan Template Generator (Tercepat)

```bash
# Generate template lengkap
node docx/scripts/templates/academic_indonesia.js skripsi_saya.docx

# Template sudah include:
# - Format A4 dengan margin 4-3-3-3
# - Times New Roman 12pt, spasi 1.5
# - Halaman judul, abstrak, daftar isi
# - BAB I, II, III dengan contoh
# - Penomoran halaman yang benar
```

### Opsi 2: Buat dari Scratch dengan docx-js

```javascript
const { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType } = require('docx');
const fs = require('fs');

// Import konstanta dan functions dari template
const { ACADEMIC_FORMAT, createAcademicStyles } = require('./scripts/templates/academic_indonesia.js');

const doc = new Document({
  styles: createAcademicStyles(),
  sections: [{
    properties: {
      page: {
        size: {
          width: ACADEMIC_FORMAT.PAGE_WIDTH,
          height: ACADEMIC_FORMAT.PAGE_HEIGHT
        },
        margin: {
          top: ACADEMIC_FORMAT.MARGIN_TOP,
          right: ACADEMIC_FORMAT.MARGIN_RIGHT,
          bottom: ACADEMIC_FORMAT.MARGIN_BOTTOM,
          left: ACADEMIC_FORMAT.MARGIN_LEFT
        }
      }
    },
    children: [
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("BAB I PENDAHULUAN")]
      }),
      new Paragraph({
        text: "Isi paragraf dengan format akademik Indonesia..."
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("dokumen.docx", buffer);
});
```

### Opsi 3: Gunakan Kiro dengan Skill DOCX

Cukup minta Kiro untuk membuat dokumen akademik Indonesia:

```
"Buatkan saya template skripsi dengan format akademik Indonesia"
"Buat dokumen Word dengan margin 4-3-3-3 dan Times New Roman 12pt"
"Generate laporan penelitian dengan format standar universitas Indonesia"
```

Skill akan otomatis trigger dan menggunakan format yang benar.

## Validasi Format

Setelah membuat dokumen, validasi dengan checklist ini:

```bash
# 1. Validasi XML structure
python docx/scripts/office/validate.py dokumen.docx

# 2. Buka di Microsoft Word dan periksa:
# - Margin: File > Page Setup > Margins
# - Font: Select all (Ctrl+A) > Font dialog
# - Spacing: Paragraph dialog > Indents and Spacing
# - TOC: Klik daftar isi, pastikan bisa navigate

# 3. Gunakan checklist di references/indonesian_academic_format.md
```

## Contoh Penggunaan dalam Proyek

### Membuat Skripsi Lengkap

```javascript
const { createAcademicDocument, ACADEMIC_FORMAT } = require('./docx/scripts/templates/academic_indonesia.js');
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx');
const fs = require('fs');

// Buat dokumen dengan custom content
const doc = createAcademicDocument();

// Atau modifikasi sections sesuai kebutuhan
// ... tambahkan BAB IV, V, Daftar Pustaka, Lampiran

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("skripsi_lengkap.docx", buffer);
  console.log("✓ Skripsi berhasil dibuat!");
});
```

### Membuat Tabel Akademik

```javascript
const { createAcademicTable } = require('./docx/scripts/templates/academic_indonesia.js');

// Buat tabel dengan format akademik
const tabel = createAcademicTable(
  ["Variabel", "Definisi", "Indikator"],
  [
    ["X1", "Variabel independen", "Indikator 1, 2, 3"],
    ["Y", "Variabel dependen", "Indikator 4, 5, 6"]
  ]
);

// Tambahkan ke dokumen dengan caption
const content = [
  new Paragraph({
    alignment: AlignmentType.CENTER,
    children: [
      new TextRun({ text: "Tabel 1. ", bold: true }),
      new TextRun({ text: "Definisi Variabel Penelitian" })
    ]
  }),
  tabel,
  new Paragraph({
    alignment: AlignmentType.LEFT,
    children: [
      new TextRun({ text: "Sumber: ", italic: true }),
      new TextRun({ text: "Data primer, 2024", italic: true })
    ]
  })
];
```

## Troubleshooting

### Masalah: Tabel tidak full width
**Solusi:** Pastikan menggunakan `ACADEMIC_FORMAT.CONTENT_WIDTH` (7937 DXA)

### Masalah: Heading tidak muncul di TOC
**Solusi:** Gunakan `HeadingLevel.HEADING_1/2/3` dan pastikan `outlineLevel` sudah di-set

### Masalah: Font tidak Times New Roman
**Solusi:** Gunakan `createAcademicStyles()` dari template generator

### Masalah: Spasi tidak 1.5
**Solusi:** Set `spacing: { line: ACADEMIC_FORMAT.LINE_SPACING_1_5 }` (360 DXA)

Untuk troubleshooting lengkap, lihat `references/indonesian_academic_format.md` section 10.

## Referensi Cepat

### Nilai DXA Penting

| Elemen | Nilai | DXA |
|--------|-------|-----|
| A4 Width | 21 cm | 11906 |
| A4 Height | 29.7 cm | 16838 |
| Margin Kiri | 4 cm | 2268 |
| Margin Lain | 3 cm | 1701 |
| Content Width | 14.93 cm | 7937 |
| Font 12pt | 12 pt | 24 |
| Font 14pt | 14 pt | 28 |
| Font 10pt | 10 pt | 20 |
| Spasi 1.5 | 1.5 | 360 |
| Spasi 1.0 | 1.0 | 240 |
| Indent 1cm | 1 cm | 720 |

### Import Statement

```javascript
// Import semua yang dibutuhkan
const {
  ACADEMIC_FORMAT,
  createAcademicStyles,
  createAcademicTable,
  createAcademicDocument
} = require('./docx/scripts/templates/academic_indonesia.js');
```

## Kontribusi

Kustomisasi ini dibuat berdasarkan standar akademik Indonesia yang umum digunakan. Jika ada penyesuaian yang diperlukan untuk universitas tertentu, silakan:

1. Fork dan modifikasi `academic_indonesia.js`
2. Update konstanta `ACADEMIC_FORMAT` sesuai kebutuhan
3. Sesuaikan style definitions di `createAcademicStyles()`
4. Test dengan `validate.py`

## Lisensi

Kustomisasi ini mengikuti lisensi yang sama dengan skill DOCX utama. Lihat `LICENSE.txt` untuk detail.

---

**Dibuat:** 2024
**Versi:** 1.0
**Kompatibel dengan:** docx-js v7.x+, Node.js v14+
