#!/usr/bin/env node

/**
 * Template Generator untuk Dokumen Akademik Indonesia
 * 
 * Script ini membuat template dokumen akademik dengan format standar Indonesia:
 * - Ukuran kertas: A4
 * - Margin: 4cm (kiri), 3cm (atas, kanan, bawah)
 * - Font: Times New Roman 12pt
 * - Spasi: 1.5
 * - Alignment: Justify
 * - Indentasi paragraf: 1cm
 * 
 * Usage:
 *   node academic_indonesia.js [output_file.docx]
 */

const fs = require('fs');
const { 
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, HeadingLevel, BorderStyle, WidthType, 
  ShadingType, PageNumber, TableOfContents, NumberFormat, PageBreak
} = require('docx');

// Konstanta untuk format akademik Indonesia
const ACADEMIC_FORMAT = {
  // Ukuran A4 dalam DXA (1440 DXA = 1 inch)
  PAGE_WIDTH: 11906,
  PAGE_HEIGHT: 16838,
  
  // Margin dalam DXA
  MARGIN_TOP: 1701,      // 3 cm
  MARGIN_RIGHT: 1701,    // 3 cm
  MARGIN_BOTTOM: 1701,   // 3 cm
  MARGIN_LEFT: 2268,     // 4 cm (untuk penjilidan)
  
  // Content width: 11906 - 2268 - 1701 = 7937 DXA
  CONTENT_WIDTH: 7937,
  
  // Font settings
  FONT_FAMILY: "Times New Roman",
  FONT_SIZE: 24,         // 12pt (24 half-points)
  FONT_COLOR: "000000",  // Hitam pekat
  
  // Spacing
  LINE_SPACING_1_5: 360, // 1.5 line spacing
  LINE_SPACING_SINGLE: 240,
  LINE_SPACING_DOUBLE: 480,
  
  // Indentation
  FIRST_LINE_INDENT: 720, // 1 cm
};

/**
 * Membuat style untuk dokumen akademik Indonesia
 */
function createAcademicStyles() {
  return {
    default: {
      document: {
        run: {
          font: ACADEMIC_FORMAT.FONT_FAMILY,
          size: ACADEMIC_FORMAT.FONT_SIZE,
          color: ACADEMIC_FORMAT.FONT_COLOR
        }
      }
    },
    paragraphStyles: [
      // Normal paragraph
      {
        id: "Normal",
        name: "Normal",
        run: {
          font: ACADEMIC_FORMAT.FONT_FAMILY,
          size: ACADEMIC_FORMAT.FONT_SIZE,
          color: ACADEMIC_FORMAT.FONT_COLOR
        },
        paragraph: {
          alignment: AlignmentType.JUSTIFIED,
          spacing: {
            line: ACADEMIC_FORMAT.LINE_SPACING_1_5,
            before: 0,
            after: 0
          },
          indent: {
            firstLine: ACADEMIC_FORMAT.FIRST_LINE_INDENT
          }
        }
      },
      // BAB (Chapter) - Bold, All Caps, Centered
      {
        id: "Heading1",
        name: "Heading 1",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: {
          font: ACADEMIC_FORMAT.FONT_FAMILY,
          size: 28, // 14pt untuk BAB
          bold: true,
          color: ACADEMIC_FORMAT.FONT_COLOR,
          allCaps: true
        },
        paragraph: {
          alignment: AlignmentType.CENTER,
          spacing: {
            before: 240,
            after: 240,
            line: ACADEMIC_FORMAT.LINE_SPACING_1_5
          },
          outlineLevel: 0
        }
      },
      // Sub-bab Level 1
      {
        id: "Heading2",
        name: "Heading 2",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: {
          font: ACADEMIC_FORMAT.FONT_FAMILY,
          size: ACADEMIC_FORMAT.FONT_SIZE,
          bold: true,
          color: ACADEMIC_FORMAT.FONT_COLOR
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          spacing: {
            before: 180,
            after: 180,
            line: ACADEMIC_FORMAT.LINE_SPACING_1_5
          },
          outlineLevel: 1
        }
      },
      // Sub-bab Level 2
      {
        id: "Heading3",
        name: "Heading 3",
        basedOn: "Normal",
        next: "Normal",
        quickFormat: true,
        run: {
          font: ACADEMIC_FORMAT.FONT_FAMILY,
          size: ACADEMIC_FORMAT.FONT_SIZE,
          bold: true,
          color: ACADEMIC_FORMAT.FONT_COLOR
        },
        paragraph: {
          alignment: AlignmentType.LEFT,
          spacing: {
            before: 120,
            after: 120,
            line: ACADEMIC_FORMAT.LINE_SPACING_1_5
          },
          outlineLevel: 2
        }
      }
    ]
  };
}

/**
 * Membuat tabel dengan gaya akademik Indonesia (tanpa garis vertikal)
 */
function createAcademicTable(headers, rows) {
  const topBottomBorder = { style: BorderStyle.SINGLE, size: 6, color: "000000" };
  const noBorder = { style: BorderStyle.NONE, size: 0 };
  
  const numColumns = headers.length;
  const columnWidth = Math.floor(ACADEMIC_FORMAT.CONTENT_WIDTH / numColumns);
  const columnWidths = Array(numColumns).fill(columnWidth);
  
  // Adjust last column to match exact content width
  const remainder = ACADEMIC_FORMAT.CONTENT_WIDTH - (columnWidth * numColumns);
  columnWidths[numColumns - 1] += remainder;
  
  const tableRows = [
    // Header row
    new TableRow({
      children: headers.map((header, index) => new TableCell({
        borders: {
          top: topBottomBorder,
          bottom: topBottomBorder,
          left: noBorder,
          right: noBorder
        },
        width: { size: columnWidths[index], type: WidthType.DXA },
        shading: { fill: "FFFFFF", type: ShadingType.CLEAR },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({
          alignment: AlignmentType.CENTER,
          children: [new TextRun({ text: header, bold: true })]
        })]
      }))
    }),
    // Data rows
    ...rows.map((row, rowIndex) => new TableRow({
      children: row.map((cell, cellIndex) => new TableCell({
        borders: {
          top: noBorder,
          bottom: rowIndex === rows.length - 1 ? topBottomBorder : noBorder,
          left: noBorder,
          right: noBorder
        },
        width: { size: columnWidths[cellIndex], type: WidthType.DXA },
        margins: { top: 80, bottom: 80, left: 120, right: 120 },
        children: [new Paragraph({ text: cell })]
      }))
    }))
  ];
  
  return new Table({
    width: { size: ACADEMIC_FORMAT.CONTENT_WIDTH, type: WidthType.DXA },
    columnWidths: columnWidths,
    rows: tableRows
  });
}

/**
 * Membuat dokumen template akademik Indonesia
 */
function createAcademicDocument() {
  // Bagian preliminari (angka romawi)
  const preliminarySection = {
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
        },
        pageNumbers: {
          start: 1,
          formatType: NumberFormat.LOWER_ROMAN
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
    },
    children: [
      // Halaman Judul
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1440, after: 240 }, // 2 inch dari atas
        children: [new TextRun({
          text: "JUDUL PENELITIAN DITULIS DENGAN HURUF KAPITAL",
          bold: true,
          size: 28
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 240 },
        children: [new TextRun({
          text: "TIMES NEW ROMAN 14PT BOLD",
          bold: true,
          size: 28
        })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1440, after: 240 },
        children: [new TextRun({ text: "SKRIPSI" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 720, after: 240 },
        children: [new TextRun({ text: "Oleh:" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [new TextRun({ text: "Nama Mahasiswa", bold: true })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 240 },
        children: [new TextRun({ text: "NIM: 123456789" })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 1440, after: 240 },
        children: [new TextRun({ text: "PROGRAM STUDI [NAMA PRODI]", bold: true })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [new TextRun({ text: "FAKULTAS [NAMA FAKULTAS]", bold: true })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 60 },
        children: [new TextRun({ text: "UNIVERSITAS [NAMA UNIVERSITAS]", bold: true })]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { after: 240 },
        children: [new TextRun({ text: "2024", bold: true })]
      }),
      
      // Page break
      new Paragraph({ children: [new PageBreak()] }),
      
      // Abstrak
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 240 },
        children: [new TextRun({ text: "ABSTRAK", bold: true })]
      }),
      new Paragraph({
        text: "Abstrak ditulis dalam satu paragraf dengan maksimal 250 kata. Abstrak berisi latar belakang singkat, tujuan penelitian, metode penelitian, hasil utama, dan kesimpulan. Abstrak ditulis dengan spasi 1 (single spacing) dan tidak menggunakan indentasi paragraf."
      }),
      new Paragraph({
        spacing: { before: 120 },
        children: [
          new TextRun({ text: "Kata kunci: ", bold: true }),
          new TextRun({ text: "kata kunci 1, kata kunci 2, kata kunci 3" })
        ]
      }),
      
      // Page break
      new Paragraph({ children: [new PageBreak()] }),
      
      // Daftar Isi
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 240, after: 240 },
        children: [new TextRun({ text: "DAFTAR ISI", bold: true })]
      }),
      new TableOfContents("Daftar Isi", {
        hyperlink: true,
        headingStyleRange: "1-3"
      })
    ]
  };
  
  // Bagian isi (angka arab)
  const mainContentSection = {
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
        },
        pageNumbers: {
          start: 1,
          formatType: NumberFormat.DECIMAL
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
    },
    children: [
      // BAB I
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("BAB I PENDAHULUAN")]
      }),
      
      // 1.1 Latar Belakang
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("1.1 Latar Belakang")]
      }),
      new Paragraph({
        text: "Ini adalah contoh paragraf dengan format akademik Indonesia. Paragraf ini menggunakan font Times New Roman 12pt, spasi 1.5, alignment justify, dan indentasi paragraf 1 cm. Setiap paragraf baru akan otomatis memiliki indentasi di baris pertama."
      }),
      new Paragraph({
        text: "Paragraf kedua akan melanjutkan dengan format yang sama. Perhatikan bahwa teks akan rata kiri-kanan (justified) sehingga tepi kanan dan kiri dokumen terlihat rapi dan profesional."
      }),
      
      // 1.2 Rumusan Masalah
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("1.2 Rumusan Masalah")]
      }),
      new Paragraph({
        text: "Berdasarkan latar belakang di atas, rumusan masalah dalam penelitian ini adalah:"
      }),
      new Paragraph({
        text: "1. Bagaimana pengaruh variabel X terhadap variabel Y?"
      }),
      new Paragraph({
        text: "2. Seberapa besar kontribusi variabel X terhadap variabel Y?"
      }),
      
      // 1.3 Tujuan Penelitian
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("1.3 Tujuan Penelitian")]
      }),
      new Paragraph({
        text: "Tujuan dari penelitian ini adalah untuk menganalisis dan menjelaskan hubungan antara variabel X dan variabel Y dalam konteks penelitian akademik."
      }),
      
      // Page break
      new Paragraph({ children: [new PageBreak()] }),
      
      // BAB II
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("BAB II TINJAUAN PUSTAKA")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("2.1 Landasan Teori")]
      }),
      new Paragraph({
        text: "Bagian ini berisi teori-teori yang relevan dengan penelitian. Setiap teori harus didukung dengan sitasi yang tepat menggunakan footnote atau daftar pustaka."
      }),
      
      // Contoh tabel
      new Paragraph({
        heading: HeadingLevel.HEADING_3,
        children: [new TextRun("2.1.1 Contoh Tabel")]
      }),
      new Paragraph({
        alignment: AlignmentType.CENTER,
        spacing: { before: 120, after: 120 },
        children: [
          new TextRun({ text: "Tabel 2.1 ", bold: true }),
          new TextRun({ text: "Contoh Tabel Akademik" })
        ]
      }),
      createAcademicTable(
        ["Variabel", "Definisi", "Indikator"],
        [
          ["X1", "Variabel independen pertama", "Indikator 1, 2, 3"],
          ["X2", "Variabel independen kedua", "Indikator 4, 5, 6"],
          ["Y", "Variabel dependen", "Indikator 7, 8, 9"]
        ]
      ),
      new Paragraph({
        alignment: AlignmentType.LEFT,
        spacing: { before: 60, after: 120 },
        children: [
          new TextRun({ text: "Sumber: ", italic: true }),
          new TextRun({ text: "Data primer diolah, 2024", italic: true })
        ]
      }),
      
      // Page break
      new Paragraph({ children: [new PageBreak()] }),
      
      // BAB III
      new Paragraph({
        heading: HeadingLevel.HEADING_1,
        children: [new TextRun("BAB III METODE PENELITIAN")]
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("3.1 Jenis Penelitian")]
      }),
      new Paragraph({
        text: "Penelitian ini menggunakan pendekatan kuantitatif dengan metode survei. Data dikumpulkan melalui kuesioner yang disebarkan kepada responden."
      }),
      
      new Paragraph({
        heading: HeadingLevel.HEADING_2,
        children: [new TextRun("3.2 Populasi dan Sampel")]
      }),
      new Paragraph({
        text: "Populasi dalam penelitian ini adalah seluruh mahasiswa aktif. Sampel dipilih menggunakan teknik purposive sampling dengan kriteria tertentu."
      })
    ]
  };
  
  // Buat dokumen
  const doc = new Document({
    styles: createAcademicStyles(),
    sections: [preliminarySection, mainContentSection]
  });
  
  return doc;
}

/**
 * Main function
 */
async function main() {
  const outputFile = process.argv[2] || 'template_akademik_indonesia.docx';
  
  console.log('Membuat template dokumen akademik Indonesia...');
  
  const doc = createAcademicDocument();
  
  const buffer = await Packer.toBuffer(doc);
  fs.writeFileSync(outputFile, buffer);
  
  console.log(`✓ Template berhasil dibuat: ${outputFile}`);
  console.log('\nFormat dokumen:');
  console.log('- Ukuran kertas: A4');
  console.log('- Margin: 4cm (kiri), 3cm (atas, kanan, bawah)');
  console.log('- Font: Times New Roman 12pt');
  console.log('- Spasi: 1.5');
  console.log('- Alignment: Justify');
  console.log('- Indentasi paragraf: 1cm');
  console.log('\nTemplate ini sudah mencakup:');
  console.log('- Halaman judul');
  console.log('- Abstrak');
  console.log('- Daftar isi (otomatis)');
  console.log('- BAB I, II, III dengan sub-bab');
  console.log('- Contoh tabel akademik');
  console.log('- Penomoran halaman (romawi untuk awal, arab untuk isi)');
}

// Run
if (require.main === module) {
  main().catch(console.error);
}

module.exports = {
  ACADEMIC_FORMAT,
  createAcademicStyles,
  createAcademicTable,
  createAcademicDocument
};
