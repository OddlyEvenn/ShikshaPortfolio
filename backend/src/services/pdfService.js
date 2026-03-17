const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const generatePortfolioPDF = async (student, submission) => {
  try {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([595.28, 841.89]); // A4 dimensions
    const { width, height } = page.getSize();
    
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
    const titleFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // NGO Theme Colors (matching index.css)
    const teal = rgb(0.05, 0.58, 0.53); // #0d9488
    const amber = rgb(0.96, 0.62, 0.04); // #f59e0b
    const slate = rgb(0.2, 0.25, 0.35); // #334155

    // Top Header Bar
    page.drawRectangle({
      x: 0,
      y: height - 100,
      width: width,
      height: 100,
      color: teal,
    });

    page.drawText('SHIKSHA PORTFOLIO', {
      x: 50,
      y: height - 60,
      size: 32,
      font: titleFont,
      color: rgb(1, 1, 1)
    });

    page.drawText('Nurturing Dreams, One Word at a Time', {
      x: 50,
      y: height - 85,
      size: 12,
      font,
      color: rgb(1, 1, 1),
      opacity: 0.8
    });

    // Student Information Card Area
    page.drawRectangle({
        x: 50,
        y: height - 180,
        width: width - 100,
        height: 60,
        color: rgb(0.97, 0.98, 0.99),
        borderColor: rgb(0.88, 0.91, 0.94),
        borderWidth: 1
    });

    page.drawText('STUDENT NAME', { x: 70, y: height - 145, size: 10, font: boldFont, color: slate });
    page.drawText(student.name.toUpperCase(), { x: 70, y: height - 165, size: 16, font: boldFont, color: teal });

    page.drawText('CLASS', { x: 300, y: height - 145, size: 10, font: boldFont, color: slate });
    page.drawText(student.classId && student.classId.name ? student.classId.name : 'N/A', { x: 300, y: height - 165, size: 14, font, color: amber });

    page.drawText('DATE', { x: 450, y: height - 145, size: 10, font: boldFont, color: slate });
    page.drawText(new Date().toLocaleDateString(), { x: 450, y: height - 165, size: 14, font, color: slate });

    // Sections
    let currentY = height - 240;

    const drawContentSection = (title, text, titleColor) => {
        page.drawText(title.toUpperCase(), { x: 50, y: currentY, size: 12, font: boldFont, color: titleColor });
        currentY -= 25;
        
        // Draw background for text area
        const sectionHeight = (text.length / 65) * 15 + 40;
        page.drawRectangle({
            x: 50,
            y: currentY - sectionHeight + 15,
            width: width - 100,
            height: sectionHeight,
            color: rgb(0.99, 0.99, 0.99),
            borderColor: rgb(0.94, 0.95, 0.96),
            borderWidth: 0.5
        });

        const wrappedText = text.match(/.{1,85}(\s|$)/g) || [text];
        let textY = currentY - 5;
        wrappedText.forEach(line => {
            if (textY > 50) { // Page boundary check
                page.drawText(line.trim(), { x: 70, y: textY, size: 11, font, color: slate, lineHeight: 15 });
                textY -= 17;
            }
        });
        currentY -= sectionHeight + 40;
    };

    drawContentSection('Handwritten Transcription', submission.originalText || 'No transcription available.', slate);
    drawContentSection('Polished AI Improvement', submission.aiImprovedText || 'No improvement available.', teal);

    // Footer
    page.drawRectangle({
        x: 0,
        y: 0,
        width: width,
        height: 40,
        color: rgb(0.96, 0.97, 0.98),
    });

    page.drawText('A Shiksha Initiative - Empowering Students via AI Literacy', {
        x: width / 2 - 140,
        y: 15,
        size: 9,
        font,
        color: rgb(0.5, 0.5, 0.5)
    });

    const pdfBytes = await pdfDoc.save();
    
    const fileName = `portfolio_${student._id}_${Date.now()}.pdf`;
    const filePath = path.join(__dirname, '../../uploads/portfolios', fileName);
    
    if (!fs.existsSync(path.join(__dirname, '../../uploads/portfolios'))) {
        fs.mkdirSync(path.join(__dirname, '../../uploads/portfolios'), { recursive: true });
    }
    
    fs.writeFileSync(filePath, pdfBytes);
    
    return `/uploads/portfolios/${fileName}`;
  } catch (error) {
    console.error('Error generating PDF:', error);
    throw new Error('PDF generation failed');
  }
};

module.exports = { generatePortfolioPDF };
