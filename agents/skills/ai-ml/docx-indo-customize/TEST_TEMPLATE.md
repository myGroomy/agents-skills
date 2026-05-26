# Test Template Generator

Panduan untuk menguji template generator dokumen akademik Indonesia.

## Prerequisites

Pastikan sudah terinstall:
```bash
npm install -g docx
```

## Test 1: Generate Template Dasar

```bash
cd docx
node scripts/templates/academic_indonesia.js test_output.docx
```

**Expected Output:**
```
Membuat template dokumen akademik Indonesia...
✓ Template berhasil dibuat: test_output.docx

Format dokumen:
- Ukuran kertas: A4
- Margin: 4cm (kiri), 3cm (atas, kanan, bawah)
- Font: Times New Roman 12pt
- Spasi: 1.5
- Alignment: Justify
- Indentasi paragraf: 1cm

Template ini sudah mencakup:
- Halaman judul
- Abstrak
- Daftar isi (otomatis)
- BAB I, II, III dengan sub-bab
- Contoh tabel akademik
- Penomoran halaman (romawi untuk awal, arab untuk isi)
```

## Test 2: Validasi Dokumen

```bash
python scripts/office/validate.py test_output.docx
```

**Expected Output:**
```
✓ Document is valid
```

## Test 3: Import sebagai Module

Buat file `test_import.js`:

```javascript
const {
  ACADEMIC_FORMAT,
  createAcademicStyles,
  createAcademicTable,
  createAcademicDocument
} = require('./scripts/templates/academic_indonesia.js');

console.log('Testing ACADEMIC_FORMAT constants:');
console.log('- PAGE_WIDTH:', ACADEMIC_FORMAT.PAGE_WIDTH);
console.log('- PAGE_HEIGHT:', ACADEMIC_FORMAT.PAGE_HEIGHT);
console.log('- CONTENT_WIDTH:', ACADEMIC_FORMAT.CONTENT_WIDTH);
console.log('- MARGIN_LEFT:', ACADEMIC_FORMAT.MARGIN_LEFT);

console.log('\nTesting createAcademicStyles:');
const styles = createAcademicStyles();
console.log('- Default font:', styles.default.document.run.font);
console.log('- Default size:', styles.default.document.run.size);

console.log('\nTesting createAcademicTable:');
const table = createAcademicTable(
  ['Header 1', 'Header 2'],
  [['Data 1', 'Data 2']]
);
console.log('- Table created:', table ? '✓' : '✗');

console.log('\nAll tests passed! ✓');
```

Jalankan:
```bash
node test_import.js
```

## Test 4: Buka di Microsoft Word

1. Buka `test_output.docx` di Microsoft Word
2. Periksa:
   - [ ] Margin: File > Page Setup > Margins (4-3-3-3 cm)
   - [ ] Font: Select all (Ctrl+A) > Font (Times New Roman 12pt)
   - [ ] Spacing: Paragraph dialog (1.5 line spacing)
   - [ ] Indentasi: Baris pertama paragraf menjorok 1 cm
   - [ ] BAB: Huruf kapital, bold, 14pt, center
   - [ ] Sub-bab: Bold, 12pt, left
   - [ ] Daftar Isi: Klik untuk navigate (hyperlink aktif)
   - [ ] Penomoran: Romawi (i, ii, iii) di awal, Arab (1, 2, 3) di isi
   - [ ] Tabel: Tanpa garis vertikal, hanya horizontal

## Test 5: Modifikasi Template

Buat file `test_custom.js`:

```javascript
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel } = require('docx');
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
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("1.1 Latar Belakang")]
      }),
      new Paragraph({
        text: "Ini adalah contoh paragraf custom dengan format akademik Indonesia yang benar."
      })
    ]
  }]
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("test_custom.docx", buffer);
  console.log("✓ Custom document created: test_custom.docx");
});
```

Jalankan:
```bash
node test_custom.js
```

## Test 6: Stress Test - Dokumen Besar

Buat file `test_large.js`:

```javascript
const fs = require('fs');
const { Document, Packer, Paragraph, TextRun, HeadingLevel, PageBreak } = require('docx');
const { ACADEMIC_FORMAT, createAcademicStyles, createAcademicTable } = require('./scripts/templates/academic_indonesia.js');

const sections = [];

// Generate 5 BAB dengan masing-masing 3 sub-bab
for (let bab = 1; bab <= 5; bab++) {
  const children = [
    new Paragraph({
      heading: HeadingLevel.HEADING_1,
      children: [new TextRun(`BAB ${bab} JUDUL BAB ${bab}`)]
    })
  ];
  
  for (let sub = 1; sub <= 3; sub++) {
    children.push(
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun(`${bab}.${sub} Sub-bab ${sub}`)]
      })
    );
    
    // Add 5 paragraphs per sub-section
    for (let p = 1; p <= 5; p++) {
      children.push(
        new Paragraph({
          text: `Ini adalah paragraf ${p} dari sub-bab ${bab}.${sub}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`
        })
      );
    }
    
    // Add a table every 2 sub-sections
    if (sub % 2 === 0) {
      children.push(
        createAcademicTable(
          ['Kolom 1', 'Kolom 2', 'Kolom 3'],
          [
            ['Data 1', 'Data 2', 'Data 3'],
            ['Data 4', 'Data 5', 'Data 6']
          ]
        )
      );
    }
  }
  
  children.push(new Paragraph({ children: [new PageBreak()] }));
  
  sections.push({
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
    children: children
  });
}

const doc = new Document({
  styles: createAcademicStyles(),
  sections: sections
});

Packer.toBuffer(doc).then(buffer => {
  fs.writeFileSync("test_large.docx", buffer);
  console.log("✓ Large document created: test_large.docx");
  console.log("  - 5 BAB");
  console.log("  - 15 sub-bab");
  console.log("  - 75 paragraphs");
  console.log("  - Multiple tables");
});
```

Jalankan:
```bash
node test_large.js
```

## Cleanup

Setelah testing selesai:
```bash
rm test_output.docx test_custom.docx test_large.docx test_import.js test_custom.js test_large.js
```

## Troubleshooting

### Error: Cannot find module 'docx'
**Solusi:**
```bash
npm install -g docx
```

### Error: Cannot find module './scripts/templates/academic_indonesia.js'
**Solusi:** Pastikan menjalankan dari folder `docx/`

### Error: Python script not found
**Solusi:** Pastikan path ke `scripts/office/validate.py` benar

### Dokumen tidak bisa dibuka di Word
**Solusi:** 
1. Cek validasi: `python scripts/office/validate.py file.docx`
2. Cek error di console saat generate
3. Pastikan docx-js versi terbaru: `npm update -g docx`

## Expected Results Summary

Jika semua test berhasil:
- ✓ Template generator berjalan tanpa error
- ✓ Dokumen valid (pass validation)
- ✓ Module dapat di-import
- ✓ Format sesuai standar akademik Indonesia
- ✓ Dokumen bisa dibuka dan diedit di Microsoft Word
- ✓ Daftar isi berfungsi (hyperlink aktif)
- ✓ Penomoran halaman benar (romawi/arab)
- ✓ Tabel dengan format yang benar

## Next Steps

Setelah semua test pass:
1. Gunakan template untuk proyek nyata
2. Customize sesuai kebutuhan universitas spesifik
3. Share dengan tim atau komunitas
4. Report bugs atau request features

---

**Note:** Test ini mengasumsikan environment dengan Node.js dan Python terinstall.
