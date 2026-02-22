const { PDFDocument, rgb, StandardFonts } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const generatePortfolioPDF = async (student, submission) => {
  try {
    const pdfDoc = await PDFDocument.create();
    const page = pdfDoc.addPage([600, 800]); // A4-ish size
    const { width, height } = page.getSize();
    
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    // Header
    page.drawText('STUDENT PORTFOLIO', {
      x: 50,
      y: height - 50,
      size: 24,
      font: boldFont,
      color: rgb(0.1, 0.4, 0.7)
    });

    // Student Info
    page.drawText(`Name: ${student.name}`, { x: 50, y: height - 100, size: 14, font });
    page.drawText(`School: SVP School`, { x: 50, y: height - 120, size: 14, font });

    // Sections
    let currentY = height - 160;

    const drawSection = (title, text) => {
        page.drawText(title, { x: 50, y: currentY, size: 16, font: boldFont });
        currentY -= 20;
        const wrappedText = text.match(/.{1,70}(\s|$)/g) || [text];
        wrappedText.forEach(line => {
            page.drawText(line.trim(), { x: 50, y: currentY, size: 12, font });
            currentY -= 15;
        });
        currentY -= 20;
    };

    drawSection('Original Writing:', submission.original_text || 'No text extracted');
    drawSection('Improved Version:', submission.ai_improved_text || 'No text improved');

    const pdfBytes = await pdfDoc.save();
    
    // Save locally for now
    const fileName = `portfolio_${student.id}_${Date.now()}.pdf`;
    const filePath = path.join(__dirname, '../../uploads/portfolios', fileName);
    
    // Ensure directory exists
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
