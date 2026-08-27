import { jsPDF } from 'jspdf';
import { BOOK_PAGES } from '../data/pages';
import { ANIMALS } from '../data/animals';

export async function exportBookToPdf(
  onProgress?: (current: number, total: number) => void
): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const totalPages = BOOK_PAGES.length;

  for (let i = 0; i < totalPages; i++) {
    const page = BOOK_PAGES[i];
    onProgress?.(i + 1, totalPages);

    if (i > 0) {
      doc.addPage('a4', 'portrait');
    }

    // Draw A4 page frame (210 x 297 mm)
    // Outer border
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(1.5);
    doc.rect(10, 10, 190, 277);

    // Inner decorative margin
    doc.setLineWidth(0.5);
    doc.rect(12, 12, 186, 273);

    if (page.type === 'front-cover') {
      // FRONT COVER
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(14);
      doc.setTextColor(225, 29, 72); // Rose
      doc.text('AGES 3–6', 105, 30, { align: 'center' });

      doc.setFontSize(28);
      doc.setTextColor(30, 27, 75); // Dark Indigo
      doc.text('MY FIRST', 105, 45, { align: 'center' });

      doc.setFontSize(36);
      doc.setTextColor(225, 29, 72);
      doc.text('ANIMAL', 105, 60, { align: 'center' });

      doc.setFontSize(26);
      doc.setTextColor(217, 119, 6);
      doc.text('COLOURING BOOK', 105, 74, { align: 'center' });

      doc.setFontSize(14);
      doc.setTextColor(3, 105, 161);
      doc.text('30 Cute Animals to Colour', 105, 88, { align: 'center' });

      // Animal group text badge
      doc.setFontSize(16);
      doc.setTextColor(0, 0, 0);
      doc.setLineWidth(1.2);
      doc.roundedRect(35, 110, 140, 115, 8, 8);
      doc.setFontSize(12);
      doc.text('★ COMPLETE 30 ANIMAL COLLECTION ★', 105, 140, { align: 'center' });
      doc.text('Thick Black Outlines • Pure White Backgrounds', 105, 160, { align: 'center' });
      doc.text('Large Easy-to-Colour Shapes for Ages 3–6', 105, 180, { align: 'center' });
      doc.text('Perfect for Crayons, Pencils & Markers', 105, 200, { align: 'center' });

      doc.setFontSize(10);
      doc.setTextColor(100, 100, 100);
      doc.text('Commercial Print-Ready Edition • A4 Format (210 x 297 mm)', 105, 265, { align: 'center' });
    } else if (page.type === 'ownership') {
      // PAGE 2: THIS BOOK BELONGS TO
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(0, 0, 0);
      doc.text('THIS BOOK BELONGS TO', 105, 45, { align: 'center' });

      doc.setLineWidth(1);
      doc.line(75, 52, 135, 52);

      // Form Box
      doc.setLineWidth(1);
      doc.roundedRect(30, 85, 150, 100, 6, 6);

      doc.setFontSize(16);
      doc.text('Name: _______________________________', 45, 120);
      doc.text('Age:    _______________________________', 45, 155);

      doc.setFontSize(10);
      doc.setTextColor(120, 120, 120);
      doc.text('PAGE 2', 105, 275, { align: 'center' });
    } else if (page.type === 'instructions') {
      // PAGE 3: LET'S COLOUR!
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(24);
      doc.setTextColor(0, 0, 0);
      doc.text("LET'S COLOUR!", 105, 45, { align: 'center' });

      doc.setLineWidth(1);
      doc.line(75, 52, 135, 52);

      const rules = [
        '1. Pick your favourite colours!',
        '2. Stay inside the lines.',
        '3. Use your imagination.',
        '4. Have fun!',
        '5. There are no wrong colours!',
      ];

      doc.setFontSize(16);
      rules.forEach((rule, rIdx) => {
        doc.roundedRect(35, 80 + rIdx * 28, 140, 20, 4, 4);
        doc.text(rule, 105, 93 + rIdx * 28, { align: 'center' });
      });

      doc.setFontSize(10);
      doc.setTextColor(120, 120, 120);
      doc.text('PAGE 3', 105, 275, { align: 'center' });
    } else if (page.type === 'animal') {
      // PAGES 4–33: ANIMAL COLOURING PAGES
      const animal = ANIMALS.find((a) => a.pageNumber === page.pageNumber);

      // Header
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(120, 120, 120);
      doc.text('MY FIRST ANIMAL COLOURING BOOK', 20, 20);
      doc.text(`PAGE ${page.pageNumber}`, 190, 20, { align: 'right' });

      // Animal Name at the bottom
      doc.setFontSize(28);
      doc.setTextColor(0, 0, 0);
      const name = animal?.name || page.title;
      doc.text(name, 105, 255, { align: 'center' });

      doc.setLineWidth(0.8);
      doc.line(40, 262, 170, 262);

      // Fun fact subtitle
      if (animal?.description) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10);
        doc.setTextColor(80, 80, 80);
        doc.text(animal.description, 105, 270, { align: 'center' });
      }
    } else if (page.type === 'favourite-animal') {
      // PAGE 34: MY FAVOURITE ANIMAL
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(0, 0, 0);
      doc.text('MY FAVOURITE ANIMAL', 105, 35, { align: 'center' });
      doc.line(75, 40, 135, 40);

      doc.setFontSize(14);
      doc.text('My favourite animal is: ________________________', 25, 55);
      doc.text('Why I like it:', 25, 70);
      doc.text('________________________________________________', 25, 82);
      doc.text('________________________________________________', 25, 94);

      // Drawing Box
      doc.setLineWidth(1.2);
      doc.roundedRect(25, 105, 160, 145, 6, 6);
      doc.setFontSize(11);
      doc.setTextColor(140, 140, 140);
      doc.text('[ Draw your favourite animal here ]', 105, 175, { align: 'center' });

      doc.setFontSize(10);
      doc.text('PAGE 34', 105, 275, { align: 'center' });
    } else if (page.type === 'draw-animal') {
      // PAGE 35: DRAW YOUR OWN ANIMAL
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(0, 0, 0);
      doc.text('DRAW YOUR OWN ANIMAL!', 105, 35, { align: 'center' });
      doc.line(65, 40, 145, 40);

      doc.setFontSize(14);
      doc.text('Can you draw your favourite animal?', 105, 52, { align: 'center' });

      // Big Drawing Box (No completed animal)
      doc.setLineWidth(1.5);
      doc.roundedRect(25, 65, 160, 195, 8, 8);
      doc.setFontSize(11);
      doc.setTextColor(160, 160, 160);
      doc.text('[ Big Drawing Space ]', 105, 160, { align: 'center' });

      doc.setFontSize(10);
      doc.text('PAGE 35', 105, 275, { align: 'center' });
    } else if (page.type === 'back-cover') {
      // PAGE 36: BACK COVER
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(217, 119, 6);
      doc.text('AGES 3–6 YEARS', 105, 35, { align: 'center' });

      doc.setFontSize(24);
      doc.setTextColor(30, 27, 75);
      doc.text('30 CUTE ANIMALS TO COLOUR!', 105, 48, { align: 'center' });

      // Blurb box
      doc.setLineWidth(1);
      doc.roundedRect(25, 60, 160, 50, 6, 6);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(11);
      doc.setTextColor(40, 40, 40);
      const blurb =
        'Explore the animal world with 30 cute and easy-to-colour illustrations! This fun colouring book helps children enjoy creative play while developing pencil control, creativity and fine motor skills.';
      const splitText = doc.splitTextToSize(blurb, 145);
      doc.text(splitText, 105, 75, { align: 'center' });

      // Bullets
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.text('✔ 30 Original High-Quality Animal Line Arts', 45, 125);
      doc.text('✔ Thick Clean Outlines Easy for Little Hands', 45, 138);
      doc.text('✔ Single-Sided Feel with Dedicated Animal Focus', 45, 151);
      doc.text('✔ Designed for Crayons, Pencils & Markers', 45, 164);
      doc.text('✔ Fun Drawing & Ownership Activity Pages', 45, 177);

      // Clean ISBN / BARCODE area (no fake barcode)
      doc.setLineWidth(1.2);
      doc.rect(75, 205, 60, 30);
      doc.setFontSize(10);
      doc.setTextColor(80, 80, 80);
      doc.text('ISBN / BARCODE', 105, 218, { align: 'center' });
      doc.setFontSize(8);
      doc.setTextColor(140, 140, 140);
      doc.text('[ Reserved for Barcode ]', 105, 226, { align: 'center' });

      doc.setFontSize(10);
      doc.text('PAGE 36 (BACK COVER)', 105, 275, { align: 'center' });
    }
  }

  doc.save('My_First_Animal_Colouring_Book_36_Pages.pdf');
}
