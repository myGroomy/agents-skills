# Format Akademik Indonesia

Panduan lengkap untuk membuat dokumen akademik dengan format standar Indonesia (skripsi, tesis, laporan penelitian, makalah).

## 1. Kustomisasi Tata Letak (Page Setup)

### Ukuran Kertas
- **Standar**: A4 (21 cm × 29.7 cm)
- **DXA**: 11,906 × 16,838 (1440 DXA = 1 inch)

### Margin (Aturan 4-3-3-3)
Standar akademik Indonesia menggunakan margin khusus:

| Posisi | Ukuran | DXA | Keterangan |
|--------|--------|-----|------------|
| Kiri | 4 cm | 2268 | Ruang untuk penjilidan |
| Atas | 3 cm | 1701 | |
| Kanan | 3 cm | 1701 | |
| Bawah | 3 cm | 1701 | |

**Content Width**: 11,906 - 2,268 - 1,701 = **7,937 DXA**

### Implementasi docx-js

```javascript
sections: [{
  properties: {
    page: {
      size: {
        width: 11906,   // A4 width
        height: 16838   // A4 height
      },
      margin: {
        top: 1701,      // 3 cm
        right: 1701,    // 3 cm
        bottom: 1701,   // 3 cm
        left: 2268      // 4 cm (penjilidan)
      }
    }
  }
}]
```

## 2. Kustomisasi Tipografi

### Font Family
- **Standar**: Times New Roman
- **Alternatif**: Arial, Calibri (jarang digunakan)

### Font Size
- **Body text**: 12pt (24 half-points)
- **Heading BAB**: 14pt (28 half-points)
- **Footnote**: 10pt (20 half-points)

### Font Color
- **Standar**: #000000 (Hitam pekat)
- Hindari warna otomatis atau abu-abu

### Implementasi docx-js

```javascript
styles: {
  default: {
    document: {
      run: {
        font: "Times New Roman",
        size: 24,        // 12pt
        color: "000000"  // Hitam pekat
      }
    }
  }
}
```

## 3. Kustomisasi Paragraf dan Spasi

### Alignment (Perataan)
- **Body text**: Justify (rata kiri-kanan)
- **Heading BAB**: Center (tengah)
- **Sub-heading**: Left (kiri)
- **Judul tabel/gambar**: Center (tengah)

### Line Spacing (Spasi Baris)
- **Body text**: 1.5 spasi (360 DXA)
- **Abstrak**: 1.0 spasi (240 DXA)
- **Footnote**: 1.0 spasi (240 DXA)
- **Daftar pustaka**: 1.0 spasi (240 DXA)

### Indentasi
- **First line indent**: 1 cm (720 DXA) atau 1.27 cm (914 DXA)
- **Hanging indent** (daftar pustaka): 1 cm (720 DXA)

### Implementasi docx-js

```javascript
paragraphStyles: [
  {
    id: "Normal",
    name: "Normal",
    run: {
      font: "Times New Roman",
      size: 24,
      color: "000000"
    },
    paragraph: {
      alignment: AlignmentType.JUSTIFIED,  // Rata kiri-kanan
      spacing: {
        line: 360,        // 1.5 spasi
        before: 0,
        after: 0
      },
      indent: {
        firstLine: 720    // Indentasi 1 cm
      }
    }
  }
]
```

## 4. Kustomisasi Struktur Heading

### Hierarki Heading

#### BAB (Heading 1 / Level 0)
- **Format**: HURUF KAPITAL SEMUA
- **Font**: Times New Roman 14pt Bold
- **Alignment**: Center
- **Spacing**: Before 240, After 240
- **Contoh**: "BAB I PENDAHULUAN"

#### Sub-bab Level 1 (Heading 2 / Level 1)
- **Format**: Title Case atau Sentence case
- **Font**: Times New Roman 12pt Bold
- **Alignment**: Left
- **Spacing**: Before 180, After 180
- **Contoh**: "1.1 Latar Belakang"

#### Sub-bab Level 2 (Heading 3 / Level 2)
- **Format**: Title Case atau Sentence case
- **Font**: Times New Roman 12pt Bold
- **Alignment**: Left
- **Spacing**: Before 120, After 120
- **Contoh**: "1.1.1 Konteks Penelitian"

### Implementasi docx-js

```javascript
paragraphStyles: [
  // BAB (Heading 1)
  {
    id: "Heading1",
    name: "Heading 1",
    run: {
      font: "Times New Roman",
      size: 28,           // 14pt
      bold: true,
      color: "000000",
      allCaps: true       // KAPITAL SEMUA
    },
    paragraph: {
      alignment: AlignmentType.CENTER,
      spacing: { before: 240, after: 240, line: 360 },
      outlineLevel: 0     // Untuk TOC
    }
  },
  // Sub-bab Level 1 (Heading 2)
  {
    id: "Heading2",
    name: "Heading 2",
    run: {
      font: "Times New Roman",
      size: 24,           // 12pt
      bold: true,
      color: "000000"
    },
    paragraph: {
      alignment: AlignmentType.LEFT,
      spacing: { before: 180, after: 180, line: 360 },
      outlineLevel: 1
    }
  }
]
```

### Table of Contents (Daftar Isi)

```javascript
new TableOfContents("Daftar Isi", {
  hyperlink: true,
  headingStyleRange: "1-3"  // Include Heading 1-3
})
```

## 5. Elemen Pendukung

### Header & Footer

#### Penomoran Halaman

**Bagian Preliminari** (Angka Romawi: i, ii, iii, ...)
- Abstrak
- Kata Pengantar
- Daftar Isi
- Daftar Tabel
- Daftar Gambar

```javascript
properties: {
  page: {
    pageNumbers: {
      start: 1,
      formatType: NumberFormat.LOWER_ROMAN  // i, ii, iii
    }
  }
},
footers: {
  default: new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: [PageNumber.CURRENT] })]
    })]
  })
}
```

**Bagian Isi** (Angka Arab: 1, 2, 3, ...)
- BAB I, II, III, dst
- Daftar Pustaka
- Lampiran

```javascript
properties: {
  page: {
    pageNumbers: {
      start: 1,
      formatType: NumberFormat.DECIMAL  // 1, 2, 3
    }
  }
},
footers: {
  default: new Footer({
    children: [new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ children: [PageNumber.CURRENT] })]
    })]
  })
}
```

#### Halaman Pertama Berbeda

Untuk halaman judul (tanpa nomor halaman):

```javascript
properties: {
  titlePage: true  // Halaman pertama berbeda
},
footers: {
  first: new Footer({ children: [] }),  // Kosong
  default: new Footer({ /* nomor halaman */ })
}
```

### Footnotes (Catatan Kaki)

Format sitasi akademik Indonesia:

```javascript
footnotes: {
  1: {
    children: [new Paragraph({
      spacing: { line: 240 },  // Single spacing
      children: [
        new TextRun({
          text: "Nama Penulis, ",
          size: 20,  // 10pt
          font: "Times New Roman"
        }),
        new TextRun({
          text: "Judul Buku",
          size: 20,
          font: "Times New Roman",
          italics: true  // Judul italic
        }),
        new TextRun({
          text: " (Kota: Penerbit, Tahun), hlm. XX.",
          size: 20,
          font: "Times New Roman"
        })
      ]
    })]
  }
}
```

**Penggunaan Ibid:**

```javascript
footnotes: {
  2: {
    children: [new Paragraph({
      spacing: { line: 240 },
      children: [
        new TextRun({
          text: "Ibid., hlm. XX.",
          size: 20,
          font: "Times New Roman",
          italics: true
        })
      ]
    })]
  }
}
```

### Tabel

#### Gaya Tabel Akademik (Tanpa Garis Vertikal)

```javascript
const topBottomBorder = { style: BorderStyle.SINGLE, size: 6, color: "000000" };
const noBorder = { style: BorderStyle.NONE, size: 0 };

new Table({
  width: { size: 7937, type: WidthType.DXA },  // Content width A4
  columnWidths: [2646, 2646, 2645],  // 3 kolom
  rows: [
    // Header row
    new TableRow({
      children: [
        new TableCell({
          borders: {
            top: topBottomBorder,
            bottom: topBottomBorder,
            left: noBorder,
            right: noBorder
          },
          width: { size: 2646, type: WidthType.DXA },
          children: [new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({ text: "Header", bold: true })]
          })]
        })
      ]
    }),
    // Data rows dengan border bawah hanya di row terakhir
  ]
})
```

#### Judul Tabel (Caption)

**Di atas tabel:**

```javascript
new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 120, after: 120 },
  children: [
    new TextRun({ text: "Tabel 1. ", bold: true }),
    new TextRun({ text: "Judul Tabel" })
  ]
})
```

**Sumber tabel (di bawah):**

```javascript
new Paragraph({
  alignment: AlignmentType.LEFT,
  spacing: { before: 60, after: 120 },
  children: [
    new TextRun({ text: "Sumber: ", italic: true }),
    new TextRun({ text: "Data primer diolah, 2024", italic: true })
  ]
})
```

### Gambar

#### Judul Gambar (Caption)

**Di bawah gambar:**

```javascript
new Paragraph({
  children: [new ImageRun({
    type: "png",
    data: fs.readFileSync("gambar.png"),
    transformation: { width: 400, height: 300 }
  })]
}),
new Paragraph({
  alignment: AlignmentType.CENTER,
  spacing: { before: 60, after: 120 },
  children: [
    new TextRun({ text: "Gambar 1. ", bold: true }),
    new TextRun({ text: "Judul Gambar" })
  ]
})
```

## 6. Struktur Dokumen Lengkap

### Urutan Bagian Dokumen

1. **Halaman Judul** (tanpa nomor)
2. **Halaman Pengesahan** (tanpa nomor)
3. **Abstrak** (i)
4. **Kata Pengantar** (ii)
5. **Daftar Isi** (iii)
6. **Daftar Tabel** (iv)
7. **Daftar Gambar** (v)
8. **BAB I PENDAHULUAN** (1)
   - 1.1 Latar Belakang
   - 1.2 Rumusan Masalah
   - 1.3 Tujuan Penelitian
   - 1.4 Manfaat Penelitian
9. **BAB II TINJAUAN PUSTAKA** (...)
   - 2.1 Landasan Teori
   - 2.2 Penelitian Terdahulu
   - 2.3 Kerangka Pemikiran
   - 2.4 Hipotesis
10. **BAB III METODE PENELITIAN** (...)
    - 3.1 Jenis Penelitian
    - 3.2 Populasi dan Sampel
    - 3.3 Teknik Pengumpulan Data
    - 3.4 Teknik Analisis Data
11. **BAB IV HASIL DAN PEMBAHASAN** (...)
12. **BAB V PENUTUP** (...)
    - 5.1 Kesimpulan
    - 5.2 Saran
13. **DAFTAR PUSTAKA**
14. **LAMPIRAN**

## 7. Checklist Format

Gunakan checklist ini untuk memastikan dokumen sesuai standar:

- [ ] Ukuran kertas A4 (11906 × 16838 DXA)
- [ ] Margin 4-3-3-3 cm (2268-1701-1701-1701 DXA)
- [ ] Font Times New Roman 12pt (24 half-points)
- [ ] Warna font hitam pekat (#000000)
- [ ] Spasi 1.5 untuk body text (360 DXA)
- [ ] Alignment justify untuk paragraf
- [ ] Indentasi paragraf 1 cm (720 DXA)
- [ ] BAB dengan huruf kapital, bold, 14pt, center
- [ ] Sub-bab dengan bold, 12pt, left
- [ ] Penomoran romawi untuk bagian awal
- [ ] Penomoran arab untuk bagian isi
- [ ] Tabel tanpa garis vertikal
- [ ] Judul tabel di atas, sumber di bawah
- [ ] Judul gambar di bawah gambar
- [ ] Footnote dengan font 10pt, single spacing
- [ ] Daftar isi otomatis dengan hyperlink

## 8. Template Generator

Gunakan script template generator untuk membuat dokumen baru:

```bash
node scripts/templates/academic_indonesia.js output.docx
```

Script ini akan membuat template lengkap dengan:
- Halaman judul
- Abstrak
- Daftar isi otomatis
- BAB I, II, III dengan contoh sub-bab
- Contoh tabel akademik
- Penomoran halaman yang benar

## 9. Tips dan Best Practices

### Konsistensi
- Gunakan style yang sama untuk semua heading di level yang sama
- Pastikan semua tabel menggunakan format yang konsisten
- Gunakan font dan ukuran yang sama untuk semua footnote

### Readability
- Jangan gunakan terlalu banyak level heading (maksimal 3-4 level)
- Berikan spacing yang cukup antara paragraf dan heading
- Gunakan tabel hanya untuk data yang memang perlu ditabelkan

### Profesionalisme
- Hindari warna selain hitam untuk teks
- Gunakan gambar dengan resolusi yang baik
- Pastikan semua sitasi lengkap dan konsisten

### Validasi
- Selalu validasi dokumen setelah dibuat: `python scripts/office/validate.py doc.docx`
- Buka dokumen di Microsoft Word untuk memastikan rendering benar
- Periksa daftar isi untuk memastikan semua heading terdeteksi

## 10. Troubleshooting

### Masalah Umum

**Tabel tidak full width:**
- Pastikan `width` tabel = 7937 DXA (content width A4)
- Pastikan sum of `columnWidths` = 7937 DXA
- Pastikan setiap cell memiliki `width` yang sesuai

**Heading tidak muncul di TOC:**
- Pastikan menggunakan `HeadingLevel.HEADING_1`, `HEADING_2`, dst
- Pastikan style memiliki `outlineLevel` (0, 1, 2, dst)
- Jangan gunakan custom style untuk heading

**Spasi tidak konsisten:**
- Gunakan `spacing: { line: 360 }` untuk 1.5 spasi
- Jangan gunakan multiple `\n` atau empty paragraphs
- Set `before` dan `after` spacing di paragraph properties

**Font tidak Times New Roman:**
- Set font di `default.document.run.font`
- Set font di setiap paragraph style
- Pastikan tidak ada override di individual TextRun

## Referensi

- ISO/IEC 29500 (Office Open XML)
- Pedoman Penulisan Skripsi/Tesis (sesuai universitas masing-masing)
- docx-js Documentation: https://docx.js.org/
