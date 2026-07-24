import mammoth from 'mammoth';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import * as pdfjsLib from 'pdfjs-dist';
import { Document, Paragraph, TextRun, Packer } from 'docx';

// Set up pdf.js worker URL
// ponytail: using standard unpkg worker fallback for reliable zero-config client side PDF rendering
pdfjsLib.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${pdfjsLib.version || '3.11.174'}/build/pdf.worker.min.js`;

// ponytail: attach html2canvas globally for jsPDF html plugin
if (typeof window !== 'undefined' && !window.html2canvas) {
  window.html2canvas = html2canvas;
}

/**
 * Converts DOCX file to PDF client-side
 * ponytail: using Mammoth HTML parser + jsPDF text/HTML rendering for fast zero-server conversion
 */
export async function convertDocxToPdf(file, onProgress) {
  try {
    onProgress(15, 'Reading DOCX document...');
    const arrayBuffer = await file.arrayBuffer();

    onProgress(40, 'Parsing Word content & styles...');
    const result = await mammoth.convertToHtml({ arrayBuffer });
    const html = result.value || '<p>No text content found in document.</p>';

    onProgress(65, 'Rendering PDF pages...');
    
    // ponytail: position container at 0,0 behind UI (z-index -9999) so html2canvas renders actual text instead of empty bounds (-9999px)
    const container = document.createElement('div');
    container.style.position = 'fixed';
    container.style.left = '0';
    container.style.top = '0';
    container.style.zIndex = '-9999';
    container.style.width = '700px';
    container.style.padding = '40px';
    container.style.background = '#ffffff';
    container.style.color = '#000000';
    container.style.fontFamily = 'Helvetica, Arial, sans-serif';
    container.style.fontSize = '14px';
    container.style.lineHeight = '1.6';
    container.innerHTML = html;
    document.body.appendChild(container);

    const pdf = new jsPDF({
      unit: 'pt',
      format: 'a4',
      orientation: 'portrait'
    });

    onProgress(85, 'Formatting PDF pages...');
    await pdf.html(container, {
      html2canvas: { scale: 1 },
      callback: () => {
        if (container.parentNode) {
          document.body.removeChild(container);
        }
      },
      x: 30,
      y: 30,
      width: 535,
      windowWidth: 750
    });

    onProgress(100, 'Conversion complete!');
    const blob = pdf.output('blob');
    const previewUrl = URL.createObjectURL(blob);

    return {
      blob,
      previewUrl,
      htmlPreview: html,
      outputName: file.name.replace(/\.[^/.]+$/, "") + ".pdf"
    };
  } catch (error) {
    console.error("DOCX to PDF error:", error);
    throw new Error("Failed to convert DOCX to PDF: " + (error.message || "Invalid or corrupt file."));
  }
}

/**
 * Converts PDF file to DOCX client-side
 * ponytail: extracts PDF text layers with pdfjs-dist and structures into DOCX paragraphs
 */
export async function convertPdfToDocx(file, onProgress) {
  try {
    onProgress(15, 'Reading PDF file...');
    const arrayBuffer = await file.arrayBuffer();

    onProgress(35, 'Loading PDF engine...');
    const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
    const pdf = await loadingTask.promise;

    const numPages = pdf.numPages;
    const docParagraphs = [];
    let extractedTextPreview = '';

    for (let i = 1; i <= numPages; i++) {
      onProgress(35 + Math.floor((i / numPages) * 50), `Extracting text from page ${i} of ${numPages}...`);
      const page = await pdf.getPage(i);
      const textContent = await page.getTextContent();

      let lastY = null;
      let pageLines = [];
      let currentLine = '';

      for (const item of textContent.items) {
        if ('str' in item) {
          // Detect newline based on vertical position change
          if (lastY !== null && Math.abs(item.transform[5] - lastY) > 6) {
            if (currentLine.trim()) pageLines.push(currentLine.trim());
            currentLine = item.str;
          } else {
            currentLine += (currentLine ? ' ' : '') + item.str;
          }
          lastY = item.transform[5];
        }
      }
      if (currentLine.trim()) pageLines.push(currentLine.trim());

      // Add Page Header indicator
      docParagraphs.push(
        new Paragraph({
          children: [
            new TextRun({
              text: `--- Page ${i} ---`,
              bold: true,
              color: "2563EB",
            }),
          ],
        })
      );

      extractedTextPreview += `\n--- Page ${i} ---\n` + pageLines.join('\n') + '\n';

      for (const line of pageLines) {
        docParagraphs.push(
          new Paragraph({
            children: [new TextRun(line)],
          })
        );
      }
    }

    onProgress(90, 'Generating Word (.docx) package...');
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: docParagraphs.length > 0 ? docParagraphs : [
            new Paragraph({ children: [new TextRun("No selectable text found in PDF.")] })
          ],
        },
      ],
    });

    const blob = await Packer.toBlob(doc);
    onProgress(100, 'Conversion complete!');
    const previewUrl = URL.createObjectURL(blob);

    return {
      blob,
      previewUrl,
      htmlPreview: `<pre style="font-family: monospace; white-space: pre-wrap;">${extractedTextPreview}</pre>`,
      outputName: file.name.replace(/\.[^/.]+$/, "") + ".docx"
    };
  } catch (error) {
    console.error("PDF to DOCX error:", error);
    throw new Error("Failed to convert PDF to DOCX: " + (error.message || "Invalid or corrupt PDF file."));
  }
}
