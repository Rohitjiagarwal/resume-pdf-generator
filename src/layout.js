const fs = require('fs');
const path = require('path');

// 1. DEFAULT FALLBACK PATHS
const DEFAULT_REGULAR = path.join(__dirname, '../assets/fonts/Roboto-Regular.ttf');
const DEFAULT_BOLD = path.join(__dirname, '../assets/fonts/Roboto-Bold.ttf');
const DEFAULT_ITALIC = path.join(__dirname, '../assets/fonts/Roboto-Italic.ttf');

const ICONS = {
  phone: "M 6.62 10.79 C 8.06 13.62 10.38 15.94 13.21 17.38 L 15.41 15.18 C 15.68 14.91 16.08 14.82 16.43 14.94 C 17.55 15.31 18.76 15.51 20 15.51 C 20.55 15.51 21 15.96 21 16.51 L 21 20 C 21 20.55 20.55 21 20 21 C 10.61 21 3 13.39 3 4 C 3 3.45 3.45 3 4 3 L 7.5 3 C 8.05 3 8.5 3.45 8.5 4 C 8.5 5.24 8.7 6.45 9.07 7.57 C 9.18 7.92 9.1 8.31 8.82 8.59 L 6.62 10.79 Z",
  email: "M 20 4 H 4 C 2.9 4 2.01 4.9 2.01 6 L 2 18 C 2 19.1 2.9 20 4 20 H 20 C 21.1 20 22 19.1 22 18 V 6 C 22 4.9 21.1 4 20 4 Z M 20 8 L 12 13 L 4 8 V 6 L 12 11 L 20 6 V 8 Z",
  location: "M 12 2 C 8.13 2 5 5.13 5 9 C 5 14.25 12 22 12 22 S 19 14.25 19 9 C 19 5.13 15.87 2 12 2 Z M 12 11.5 C 10.62 11.5 9.5 10.38 9.5 9 C 9.5 7.62 10.62 6.5 12 6.5 C 13.38 6.5 14.5 7.62 14.5 9 C 14.5 10.38 13.38 11.5 12 11.5 Z",
  calendar: "M 19 3 H 18 V 1 H 16 V 3 H 8 V 1 H 6 V 3 H 5 C 3.89 3 3 3.9 3 5 L 3 19 C 3 20.1 3.89 21 5 21 H 19 C 20.1 21 21 20.1 21 19 V 5 C 21 3.9 20.1 3 19 3 Z M 19 19 H 5 V 8 H 19 V 19 Z M 7 10 H 12 V 15 H 7 Z",
  linkedin: "M 3.9 17.9 C 3.9 19 4.8 19.9 5.9 19.9 H 18.1 C 19.2 19.9 20.1 19 20.1 17.9 V 6.1 C 20.1 5 19.2 4.1 18.1 4.1 H 5.9 C 4.8 4.1 3.9 5 3.9 6.1 V 17.9 Z M 8.8 16.4 H 6.3 V 8.5 H 8.8 V 16.4 Z M 7.5 7.4 C 6.7 7.4 6 6.7 6 5.9 C 6 5.1 6.7 4.5 7.5 4.5 C 8.3 4.5 9 5.2 9 6 C 9 6.7 8.3 7.4 7.5 7.4 Z M 17.6 16.4 H 15.1 V 11.9 C 15.1 10.7 14.1 10.1 13.3 10.1 C 12.3 10.1 11.6 10.8 11.6 11.9 V 16.4 H 9.1 V 8.5 H 11.6 V 9.6 C 12 8.9 12.8 8.3 13.9 8.3 C 16.1 8.3 17.6 9.7 17.6 12.3 V 16.4 Z"
};

function registerFonts(doc) {
  try {
    if (fs.existsSync(DEFAULT_REGULAR)) doc.registerFont("Main", DEFAULT_REGULAR);
    if (fs.existsSync(DEFAULT_BOLD)) doc.registerFont("Main-Bold", DEFAULT_BOLD);
    if (fs.existsSync(DEFAULT_ITALIC)) doc.registerFont("Main-Italic", DEFAULT_ITALIC);
  } catch (error) { /* Warning handled in loading logic */ }
}

const LAYOUT = {
  margin: 20,          
  sidebarWidth: 170,
  gap: 20,
};

module.exports = async function layout(doc, data) {
  doc.options.bufferPages = true;

  // --- CONFIG: FONTS ---
  const userFonts = data.options?.fonts || {};
  const fontPaths = {
    regular: userFonts.regular ? path.resolve(process.cwd(), userFonts.regular) : DEFAULT_REGULAR,
    bold:    userFonts.bold    ? path.resolve(process.cwd(), userFonts.bold)    : DEFAULT_BOLD,
    italic:  userFonts.italic  ? path.resolve(process.cwd(), userFonts.italic)  : DEFAULT_ITALIC
  };
  try {
    if (fs.existsSync(fontPaths.regular)) doc.registerFont("Main", fontPaths.regular);
    if (fs.existsSync(fontPaths.bold))    doc.registerFont("Main-Bold", fontPaths.bold);
    if (fs.existsSync(fontPaths.italic))  doc.registerFont("Main-Italic", fontPaths.italic);
  } catch (e) { console.warn("Font Error:", e.message); }

  // --- CONFIG: THEME ---
  const userTheme = data.options?.theme || {};
  const COLORS = {
    sidebarBg:   userTheme.sidebarBg   || '#333333',
    sidebarText: userTheme.sidebarText || '#FFFFFF',
    sidebarMuted:userTheme.sidebarMuted|| '#9CA3AF',
    accent:      userTheme.accent      || '#0EA5A5',
    textDark:    userTheme.textDark    || '#1F2937',
    textLight:   userTheme.textLight   || '#6B7280',
    textFaded:   userTheme.textFaded   || '#6E7A89',
  };

  // --- CONFIG: I18N ---
  const labels = data.options?.labels || {};
  const LABELS = {
    summary:    labels.summary    || 'SUMMARY',
    skills:     labels.skills     || 'KEY SKILLS',
    projects:   labels.projects   || 'SELECTED PROJECTS',
    experience: labels.experience || 'PROFESSIONAL EXPERIENCE',
    education:  labels.education  || 'EDUCATION',
    present:    labels.present    || 'Present'
  };

  const { width: pageWidth, height: pageHeight } = doc.page;
  const { margin, sidebarWidth, gap } = LAYOUT;
  const mainX = margin + sidebarWidth + gap;
  const mainWidth = pageWidth - mainX - margin;

  // --- BACKGROUND HANDLER ---
  doc.on('pageAdded', () => {
     drawSidebarBackground();
  });

  function drawSidebarBackground() {
    doc.save();
    doc.rect(0, 0, margin + sidebarWidth, pageHeight).fill(COLORS.sidebarBg);
    doc.restore();
  }
  drawSidebarBackground(); 

  // --- PAGE FLOW LOGIC ---
  let sidebarPage = 0;
  let mainPage = 0;

  function checkSpace(neededHeight, isSidebar) {
      if (doc.y + neededHeight > pageHeight - margin) {
          let currentPage = isSidebar ? sidebarPage : mainPage;
          const totalDocs = doc.bufferedPageRange().count;

          if (currentPage + 1 < totalDocs) {
              doc.switchToPage(currentPage + 1);
          } else {
              doc.addPage();
          }

          if (isSidebar) sidebarPage++;
          else mainPage++;

          doc.y = margin + 20;
          doc.x = isSidebar ? margin : mainX;
      }
  }

  // --- DRAWING HELPERS ---
  const setFont = (type, size, color = COLORS.textDark) => {
    let fontName = 'Main';
    if (type === 'Bold') fontName = 'Main-Bold';
    else if (type === 'Italic') fontName = 'Main-Italic';
    try { doc.font(fontName); } catch { 
        if (type === 'Bold') doc.font('Helvetica-Bold');
        else if (type === 'Italic') doc.font('Helvetica-Oblique');
        else doc.font('Helvetica');
    }
    doc.fontSize(size).fillColor(color);
    return doc;
  };

  function drawIcon(pathData, x, y, size, color) {
    doc.save();
    doc.translate(x, y);
    doc.scale(size / 24); 
    doc.path(pathData).fillColor(color).fill();
    doc.restore();
  }

  function drawDottedLine(x, y, width) {
    doc.moveTo(x, y).lineTo(x + width, y).lineWidth(0.5).strokeColor(COLORS.sidebarMuted).dash(3, { space: 3 }).stroke().undash();
  }

  function drawSolidLine(x, y, width, color = COLORS.sidebarMuted) {
    doc.moveTo(x, y).lineTo(x + width, y).lineWidth(0.5).strokeColor(color).stroke();
  }

  function drawBulletPoint(text, x, width, isSidebar) {
      const bulletHeight = doc.heightOfString(text, { width: width - 12 }) + 8;
      checkSpace(bulletHeight, isSidebar);
      
      const startY = doc.y;
      doc.circle(x + 2, startY + 4, 2).fillColor(isSidebar ? COLORS.sidebarText : COLORS.textDark).fill(); 
      setFont('Regular', 9, isSidebar ? COLORS.sidebarText : COLORS.textDark).text(text, x + 12, startY, {
          width: width - 12, align: 'left', lineGap: 2
      });
  }

  // --- NEW: DATE FORMATTER HELPER ---
  function formatDate(isoString) {
    if (!isoString) return "";
    
    // Check if input matches "YYYY-MM" exactly
    if (/^\d{4}-\d{2}$/.test(isoString)) {
        const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
        const [year, month] = isoString.split('-');
        const mIndex = parseInt(month, 10) - 1;
        const shortYear = year.slice(2); // Get last 2 digits

        if (months[mIndex]) {
            return `${months[mIndex]}'${shortYear}`;
        }
    }
    
    // Fallback: Return original string (e.g. "Present" or already formatted)
    return isoString;
  }

  // --- 1. SIDEBAR LOOP ---
 // --- 1. SIDEBAR LOOP ---
  function drawSidebarContent() {
    doc.x = margin;
    doc.y = margin + 15;
    const contentW = sidebarWidth - 10; 

    // Header
    checkSpace(80, true);
    setFont('Bold', 22, COLORS.accent).text((data.person?.name || '').toUpperCase(), margin, doc.y, { width: contentW, align: 'center' });
    doc.y += 4;
    setFont('Regular', 11, COLORS.sidebarText).text(data.person?.role || '', margin, doc.y, { width: contentW, align: 'center' });
    doc.y += 20;

    // Contact
    if (data.person?.contact) {
      const c = data.person.contact;
      const map = { phone: ICONS.phone, email: ICONS.email, location: ICONS.location, linkedin: ICONS.linkedin };
      Object.entries(c).forEach(([key, value]) => {
        if (!value) return;
        checkSpace(20, true);
        const iconPath = map[key.toLowerCase()];
        if (iconPath) drawIcon(iconPath, margin, doc.y - 2, 12, COLORS.sidebarText);
        setFont('Regular', 9, COLORS.sidebarText).text(value, margin + 18, doc.y, { width: contentW - 18 });
        doc.y += 8;
      });
    }
    doc.y += 10;

    const drawSidebarSection = (title, contentFn) => {
      checkSpace(40, true);
      drawSolidLine(margin, doc.y, contentW, '#525252'); 
      doc.y += 10;
      setFont('Bold', 12, COLORS.sidebarText).text(title.toUpperCase(), margin, doc.y);
      doc.y += 8;
      contentFn();
      doc.y += 10;
    };

    if (data.person?.summary) {
      drawSidebarSection(LABELS.summary, () => {
        const h = doc.heightOfString(data.person.summary, { width: contentW });
        checkSpace(h, true);
        setFont('Regular', 9, '#D1D5DB').text(data.person.summary, { width: contentW, align: 'left' });
      });
    }

    if (data.skills?.length) {
      drawSidebarSection(LABELS.skills, () => {
        // REMOVED setFont from here
        data.skills.forEach(s => {
            checkSpace(15, true);
            // ADDED setFont HERE: Re-applies color for every item, ensuring it survives page breaks
            setFont('Regular', 9, '#D1D5DB'); 
            doc.text(`•  ${s}`, { width: contentW });
            doc.moveDown(0.2);
        });
      });
    }

    if (data.projects?.length) {
      drawSidebarSection(LABELS.projects, () => {
        data.projects.forEach(p => {
          checkSpace(30, true);
          setFont('Bold', 10, COLORS.sidebarText).text(p.title, { width: contentW });
          
          let yearTxt = p.year || '';
          if (/^\d{4}$/.test(yearTxt)) yearTxt = `'${yearTxt.slice(2)}`;
          else if (p.year) yearTxt = p.year;

          if(yearTxt) setFont('Regular', 9, COLORS.sidebarMuted).text(yearTxt); 
          
          if(p.bullets) {
            // REMOVED setFont from outside loop
            p.bullets.forEach(b => {
                 checkSpace(15, true);
                 // ADDED setFont HERE: Re-applies color for every bullet
                 setFont('Regular', 8, '#D1D5DB');
                 doc.text(`• ${b}`, { width: contentW, indent: 5 });
            });
          }
          doc.moveDown(0.5);
        });
      });
    }
  }

  // --- 2. MAIN CONTENT LOOP ---
  function drawMainContent() {
    doc.switchToPage(0);
    doc.y = margin + 15;
    doc.x = mainX;
    mainPage = 0; 

    const drawSectionHeader = (title) => {
      checkSpace(80, false); 
      setFont('Bold', 14, COLORS.textDark).text(title.toUpperCase(), mainX, doc.y);
      doc.moveTo(mainX, doc.y + 4).lineTo(mainX + mainWidth, doc.y + 4)
         .lineWidth(1).strokeColor(COLORS.textDark).stroke(); 
      doc.y += 15;
    };

    if (data.experience?.length) {
      drawSectionHeader(LABELS.experience);
      
      data.experience.forEach((exp, index) => {
        // Calculation Group Height
        let groupHeight = 0;
        groupHeight += 14 + 6; 
        groupHeight += 13 + 6; 
        groupHeight += 11 + 6; 
        
        if (exp.summary) {
             doc.font('Main-Italic').fontSize(9);
             groupHeight += doc.heightOfString(exp.summary, { width: mainWidth }) + 5;
        }
        if (exp.bullets && exp.bullets.length > 0) {
            doc.font('Main').fontSize(9);
            groupHeight += doc.heightOfString(exp.bullets[0], { width: mainWidth - 12 }) + 5;
        }

        checkSpace(groupHeight, false); 

        // Draw Content
        setFont('Bold', 12, COLORS.accent).text(exp.company, mainX, doc.y);
        doc.y += 6; 

        setFont('Bold', 11, COLORS.textDark).text(exp.role, mainX, doc.y);
        if(exp.location) setFont('Regular', 10, COLORS.textDark).text(exp.location, mainX, doc.y, { align: 'right', width: mainWidth });
        doc.y += 3; 

        // Apply FormatDate here
        const start = formatDate(exp.start);
        const end = exp.end ? formatDate(exp.end) : LABELS.present;
        const dateStr = `${start} - ${end}`;

        drawIcon(ICONS.calendar, mainX, doc.y, 10, COLORS.textLight); 
        setFont('Regular', 9, COLORS.textLight).text(dateStr, mainX + 15, doc.y);
        doc.moveDown(0.6);

        if(exp.summary) {
          setFont('Italic', 9, COLORS.textFaded).text(exp.summary, mainX, doc.y, { width: mainWidth });
          doc.moveDown(0.3);
        }

        if(exp.bullets) exp.bullets.forEach(b => drawBulletPoint(b, mainX, mainWidth, false));

        if(exp.sections) {
            doc.moveDown(0.5);
            exp.sections.forEach(sec => {
                checkSpace(40, false); 
                if(sec.title) setFont('Bold', 10, COLORS.textDark).text(sec.title);
                if(sec.bullets) sec.bullets.forEach(b => drawBulletPoint(b, mainX, mainWidth, false));
                doc.moveDown(0.5);
            });
        }
        doc.moveDown(1);
        
        if (index < data.experience.length - 1) {
            checkSpace(10, false);
            drawDottedLine(mainX, doc.y - 5, mainWidth);
            doc.moveDown(1);
        }
      });
    }

    if (data.education?.length) {
      checkSpace(40, false);
      drawDottedLine(mainX, doc.y, mainWidth); 
      doc.moveDown(1.5);
      
      drawSectionHeader(LABELS.education);

      data.education.forEach(edu => {
        let eduHeight = 13 + 6 + 12 + 6 + 11 + 10; 
        checkSpace(eduHeight, false);

        setFont('Bold', 11, COLORS.accent).text(edu.degree, mainX, doc.y);
        doc.y += 6; 
        
        setFont('Bold', 10, COLORS.textDark).text(edu.school, mainX, doc.y);
        if(edu.location) setFont('Regular', 10, COLORS.textDark).text(edu.location, mainX, doc.y, { align: 'right', width: mainWidth });
        doc.y += 3; 

        // Apply FormatDate here
        const start = formatDate(edu.start);
        const end = edu.end ? formatDate(edu.end) : LABELS.present;
        const dateStr = `${start} - ${end}`;

        drawIcon(ICONS.calendar, mainX, doc.y, 10, COLORS.textLight);
        setFont('Regular', 9, COLORS.textLight).text(dateStr, mainX + 15, doc.y);
        doc.moveDown(1);
      });
    }
  }

  // --- 3. FOOTERS ---
  function drawFooters() {
    const range = doc.bufferedPageRange(); 
    
    for (let i = 0; i < range.count; i++) {
        doc.switchToPage(i);
        
        const oldBottomMargin = doc.page.margins.bottom;
        doc.page.margins.bottom = 0; // Disable margin check for footer

        const footerY = pageHeight - 15;
        
        doc.lineWidth(0.5).strokeColor('#E5E7EB')
           .moveTo(margin, footerY - 5)
           .lineTo(pageWidth - margin, footerY - 5)
           .stroke();

        setFont('Regular', 8, '#6B7280')
           .text(`${data.person?.name || 'Resume'} | Page ${i + 1} of ${range.count}`, 
                 margin, 
                 footerY, 
                 { width: pageWidth - (margin * 2), align: 'center' }
           );

        doc.page.margins.bottom = oldBottomMargin;
    }
  }

  drawSidebarContent();
  drawMainContent();
  drawFooters();
};