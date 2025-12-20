import { PDFDocument, RotationTypes, StandardFonts, rgb, degrees, PDFFont } from '@cantoo/pdf-lib';
import * as RNFS from '@dr.pogodin/react-native-fs';
import { ScannedImage } from '../../types/props';
import { fromByteArray } from 'react-native-quick-base64';
import recognizeTextFromImage from './recognizeTextFromImage';
import * as Application from 'expo-application';
import * as ImageManipulator from 'expo-image-manipulator';
import FileService from '@/src/services/io/FileService';
import { SaveFormat } from 'expo-image-manipulator';
// import fontkit from 'fontkit'; // <- Do not use @pdf-lib/fontkit

// Standard page sizes in points (72 points = 1 inch)
const PAGE_SIZES = {
  A4: { width: 595, height: 842 }, // 210x297mm
  LETTER: { width: 612, height: 792 }, // 8.5x11"
} as const;

// Page configuration with margins
const PAGE_CONFIG = {
  size: PAGE_SIZES.A4,
  margins: { top: 40, bottom: 40, left: 40, right: 40 },
} as const;

// Calculate available space for content
const getAvailableSpace = () => ({
  width: PAGE_CONFIG.size.width - PAGE_CONFIG.margins.left - PAGE_CONFIG.margins.right,
  height: PAGE_CONFIG.size.height - PAGE_CONFIG.margins.top - PAGE_CONFIG.margins.bottom,
});

// Calculate scaled dimensions preserving aspect ratio
const calculateScaledDimensions = (originalWidth: number, originalHeight: number, maxWidth: number, maxHeight: number) => {
  const aspectRatio = originalWidth / originalHeight;
  let scaledWidth = maxWidth;
  let scaledHeight = maxWidth / aspectRatio;

  if (scaledHeight > maxHeight) {
    scaledHeight = maxHeight;
    scaledWidth = maxHeight * aspectRatio;
  }

  return { width: scaledWidth, height: scaledHeight };
};

// Calculate centered position on page
const calculateCenteredPosition = (contentWidth: number, contentHeight: number, availableWidth: number, availableHeight: number, marginLeft: number, marginBottom: number) => {
  const x = marginLeft + (availableWidth - contentWidth) / 2;
  const y = marginBottom + (availableHeight - contentHeight) / 2;
  return { x, y };
};



export async function convertImagesToPDF(images: ScannedImage[]): Promise<string> {
    try {
        const timestamp = new Date().getTime();
        // Create a new PDF document
        const pdfDoc = await PDFDocument.create();
        // Set all available metadata fields on the PDFDocument. Note that these fields
        // are visible in the "Document Properties" section of most PDF readers.
        pdfDoc.setTitle(`Voicen AI App Scan ${timestamp}`)
        pdfDoc.setAuthor('Voicen AI App')
        pdfDoc.setSubject('Scanned Document')
        pdfDoc.setKeywords(['Voicen', 'AI Reader'])
        pdfDoc.setProducer(`Voicen App ${Application.nativeApplicationVersion}`)
        pdfDoc.setCreator('Voicen App')
        // pdfDoc.setCreator('Voicen App (https://github.com/Hopding/pdf-lib)')
        pdfDoc.setCreationDate(new Date(Date.now()))
        pdfDoc.setModificationDate(new Date('Date.now()'))

        // Register the `fontkit` instance
        // pdfDoc.registerFontkit(fontkit
        
        // Embed the standard font
        const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
        
        // Process each image
        for (const image of images) {
            // Read the normalized image file as base64
            // const imageBase64 = await RNFS.readFile(manipulatedImage.uri, 'base64');
            const imageBase64 = await RNFS.readFile(image.uri, 'base64');
            
            // Embed the image in the PDF
            let pdfImage;
            if (image.uri.toLowerCase().endsWith('.png')) {
                pdfImage = await pdfDoc.embedPng(imageBase64);
            } else if (image.uri.toLowerCase().endsWith('.jpg') || image.uri.toLowerCase().endsWith('.jpeg')) {
                pdfImage = await pdfDoc.embedJpg(imageBase64);
            } else {
                try {
                    // Load the image using expo-image-manipulator
                    const manipulator = ImageManipulator.ImageManipulator.manipulate(image.uri);
                    // Load the image without making any changes
                    const newImage = await manipulator.renderAsync();
                    // Convert the image to jpeg using expo-image-manipulator
                    const manipulatedImage = await newImage.saveAsync({
                        format: SaveFormat.JPEG,
                        base64: true
                    });
                    

                    
                    // Read the converted image
                    pdfImage = await pdfDoc.embedJpg(manipulatedImage.base64!);
                    
                    // Clean up the temporary converted image
                    await FileService.deleteFile(manipulatedImage.uri);
                } catch (error) {
                    // console.error('Error converting image:', error);
                    continue; // Skip this image if conversion fails
                }
            }

            if (!pdfImage) {
                // console.error('Failed to embed image:', image.uri);
                continue; // Skip this image if embedding fails
            }

            // console.log("PDF IMAGE: ", image.width, image.height)
            
            // Add a new page with standardized dimensions
            const page = pdfDoc.addPage([PAGE_CONFIG.size.width, PAGE_CONFIG.size.height]);
            
            // Calculate scaled dimensions while preserving aspect ratio
            const availableSpace = getAvailableSpace();
            const { width: scaledWidth, height: scaledHeight } = calculateScaledDimensions(
                image.width,
                image.height,
                availableSpace.width,
                availableSpace.height
            );
            
            // Calculate centered position on page
            const { x, y } = calculateCenteredPosition(
                scaledWidth,
                scaledHeight,
                availableSpace.width,
                availableSpace.height,
                PAGE_CONFIG.margins.left,
                PAGE_CONFIG.margins.bottom
            );
            
            // Draw the image on the page (centered and scaled)
            page.drawImage(pdfImage, {
                x,
                y,
                width: scaledWidth,
                height: scaledHeight,
            });

            // Get recognized text
            const pageText = await recognizeTextFromImage(image.uri);
            if (pageText.blocks) {
                // Calculate scaling factor for text coordinates
                const scaleX = scaledWidth / image.width;
                const scaleY = scaledHeight / image.height;
                
                for (const block of pageText.blocks) {
                    for (const line of block.lines) {
                        if (line.frame) {
                            // Scale line dimensions and positions
                            const scaledLineHeight = line.frame.height * scaleY;
                            const scaledLineWidth = line.frame.width * scaleX;
                            const scaledLeft = line.frame.left * scaleX;
                            const scaledTop = line.frame.top * scaleY;
                            
                            // Calculate font size based on scaled line height
                            const fontSize = computeFontSizeToFitBox(line.text, scaledLineWidth, scaledLineHeight, line.angle || 0, font);
                            // console.log("LINE HEIGHT: ", scaledLineHeight, "FONT SIZE: ", fontSize, "ANGLE: ", line.angle, "LINE TEXT: ", line.text, "LINE WIDTH: ", scaledLineWidth)
                            
                            // Transform coordinates to match scaled and centered image
                            // Note: PDF coordinates start from bottom-left, while our frame is top-left
                            const textX = x + scaledLeft;
                            const textY = y + (scaledHeight - scaledTop - scaledLineHeight);
                            
                            // Draw text at the correct position
                            page.drawText(line.text, {
                                x: textX,
                                y: textY,
                                size: fontSize,
                                // maxWidth: scaledLineWidth,
                                font: font,
                                color: rgb(0, 0, 0), // Black color using rgb helper
                                opacity: 0, // Make text transparent
                                rotate: degrees(toCompatibleAngle(Math.round(line.angle || 0))) // Use degrees helper function
                            });
                        }
                    }
                }
            }
        }
        
        // Save the PDF
        const pdfBytes = await pdfDoc.save();
        
        // Convert to base64
        const pdfBase64 = fromByteArray(pdfBytes);
        
        // Generate a unique filename
        const pdfPath = `${RNFS.DocumentDirectoryPath}/scanned_document_${timestamp}.pdf`;
        
        // Write the PDF file
        await RNFS.writeFile(pdfPath, pdfBase64, 'base64');
        
        return pdfPath;
    } catch (error) {
        // console.error('Error converting images to PDF:', error);
        throw error;
    }
} 

const toCompatibleAngle = (angle: number): number => {
    // Flip vertically to go from top-left to bottom-left coordinate logic
    const flipped = -angle;
    // Normalize to [0, 360)
    return ((flipped % 360) + 360) % 360;
};

const getEffectiveFontHeight = (width: number, height: number, angleDeg: number): number => {
    const angle = Math.abs(angleDeg % 180);
    return (angle > 45 && angle < 135) ? width : height;
};

const getEffectiveFontWidth = (width: number, height: number, angleDeg: number): number => {
    const angle = Math.abs(angleDeg % 180);
    return (angle > 45 && angle < 135) ? height : width;
};
  
const computeFontSizeToFitBox = (
    text: string,
    boxWidth: number,
    boxHeight: number,
    angleDeg: number,
    font: PDFFont,
  ): number => {
    const effectiveHeight = getEffectiveFontHeight(boxWidth, boxHeight, angleDeg);
    const effectiveWidth = getEffectiveFontWidth(boxWidth, boxHeight, angleDeg);
  
    let fontSize = font.sizeAtHeight(effectiveHeight);
    const textWidth = font.widthOfTextAtSize(text, fontSize);
  
    if (textWidth > effectiveWidth) {
      fontSize *= effectiveWidth / textWidth; // scale down to fit in layout direction
    }
  
    return fontSize;
};