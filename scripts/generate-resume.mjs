import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import fs from "node:fs";
import path from "node:path";

async function generateResume() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([595.28, 841.89]); // A4 portrait

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);
  const fontSerifBold = await doc.embedFont(StandardFonts.TimesRomanBold);

  const pearlBg = rgb(0.992, 0.988, 0.976);
  const charcoal = rgb(0.118, 0.118, 0.133);
  const muted = rgb(0.36, 0.35, 0.33);
  const gold = rgb(0.72, 0.56, 0.28);
  const softRule = rgb(0.87, 0.82, 0.72);
  const warmBox = rgb(0.965, 0.949, 0.918);

  // Subtle Pearl White page background
  page.drawRectangle({
    x: 0,
    y: 0,
    width: 595.28,
    height: 841.89,
    color: pearlBg,
  });

  // Top Champagne Gold accent bar
  page.drawRectangle({
    x: 0,
    y: 834,
    width: 595.28,
    height: 8,
    color: gold,
  });

  const marginX = 48;
  const maxWidth = 595.28 - marginX * 2;
  let y = 796;

  function wrapLines(text, font, size, width) {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= width) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function drawSectionHeader(title) {
    y -= 10;
    page.drawText(title.toUpperCase(), {
      x: marginX,
      y,
      size: 10.5,
      font: fontBold,
      color: gold,
    });
    y -= 6;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: marginX + maxWidth, y },
      thickness: 0.9,
      color: softRule,
    });
    y -= 15;
  }

  function drawParagraph(text, size = 9.7, lineHeight = 14, color = charcoal, font = fontRegular, indent = 0) {
    const lines = wrapLines(text, font, size, maxWidth - indent);
    for (const line of lines) {
      page.drawText(line, { x: marginX + indent, y, size, font, color });
      y -= lineHeight;
    }
  }

  // Header
  page.drawText("ABHISHEK J.", {
    x: marginX,
    y,
    size: 24,
    font: fontSerifBold,
    color: charcoal,
  });
  y -= 18;
  page.drawText("Computer Science & Engineering Student  |  Passionate About Coding, AI & Technology", {
    x: marginX,
    y,
    size: 10.5,
    font: fontBold,
    color: gold,
  });
  y -= 16;

  page.drawText(
    "Email: abhishekjalikoppa148@gmail.com   |   GitHub: github.com/abhishekjalikoppa148-prog",
    { x: marginX, y, size: 9, font: fontRegular, color: muted }
  );
  y -= 13;
  page.drawText(
    "LinkedIn: linkedin.com/in/abhishek-j-4b33b3311/   |   Location: Davangere, Karnataka, India",
    { x: marginX, y, size: 9, font: fontRegular, color: muted }
  );
  y -= 12;

  // Career Objective
  drawSectionHeader("Career Objective");
  drawParagraph(
    "3rd-year Bachelor of Engineering student in Computer Science and Engineering at Bapuji Institute of Engineering and Technology (BIET), Davangere, with strong interest in software development, artificial intelligence, machine learning, and full-stack web engineering. Seeking Software Development Intern and AI/ML Intern opportunities to contribute clean, reliable code and grow toward roles as a Software Developer, AI/ML Engineer, or Full-Stack Developer."
  );

  // Education
  drawSectionHeader("Education");
  page.drawText("Bachelor of Engineering (B.E.) — Computer Science and Engineering", {
    x: marginX,
    y,
    size: 10.5,
    font: fontBold,
    color: charcoal,
  });
  page.drawText("3rd Year (Pursuing)", {
    x: marginX + maxWidth - fontBold.widthOfTextAtSize("3rd Year (Pursuing)", 9.5),
    y,
    size: 9.5,
    font: fontBold,
    color: gold,
  });
  y -= 14;
  page.drawText("Bapuji Institute of Engineering and Technology (BIET), Davangere", {
    x: marginX,
    y,
    size: 9.8,
    font: fontRegular,
    color: muted,
  });
  y -= 14;

  // Technical Skills
  drawSectionHeader("Technical Skills");
  const skillRows = [
    ["Programming Languages:", "C, C++, Python, Java, JavaScript"],
    ["Frontend Development:", "HTML, CSS, React, Angular"],
    ["Backend Development:", "Node.js, Express.js, REST APIs"],
    ["Databases:", "MySQL, MongoDB"],
    ["AI & Machine Learning:", "Machine Learning, Deep Learning"],
    ["Developer Tools:", "Git, GitHub, VS Code, Linux (Ubuntu), Streamlit"],
  ];

  for (const [label, items] of skillRows) {
    page.drawText(label, { x: marginX, y, size: 9.6, font: fontBold, color: charcoal });
    page.drawText(items, { x: marginX + 135, y, size: 9.6, font: fontRegular, color: muted });
    y -= 14.5;
  }

  // Projects
  drawSectionHeader("Featured Projects");

  // Project 1
  page.drawRectangle({
    x: marginX - 6,
    y: y - 108,
    width: maxWidth + 12,
    height: 122,
    color: warmBox,
    borderColor: softRule,
    borderWidth: 0.7,
  });
  page.drawText("NeuroMitra — EEG-Based Seizure Risk Prediction System", {
    x: marginX + 4,
    y,
    size: 10.6,
    font: fontBold,
    color: charcoal,
  });
  y -= 14;
  page.drawText("Tech Stack: Python, Machine Learning, EEG Signal Processing, Streamlit", {
    x: marginX + 4,
    y,
    size: 9,
    font: fontBold,
    color: gold,
  });
  y -= 14;
  drawParagraph(
    "A software-based seizure risk prediction system that analyzes EEG signals using machine learning to identify potential seizure risk and provide early-warning insights.",
    9.4,
    13,
    charcoal,
    fontRegular,
    4
  );
  drawParagraph(
    "• Built EEG data processing and machine learning-based risk prediction pipelines with an interactive Streamlit monitoring dashboard and seizure risk visualization.",
    9.2,
    12.5,
    muted,
    fontRegular,
    4
  );
  page.drawText(
    "GitHub: github.com/Bhim6361/NeuroMitra   |   Demo: neuromitra-5xkv8uiburkhvm6evgbwft.streamlit.app",
    { x: marginX + 4, y, size: 8.6, font: fontRegular, color: charcoal }
  );
  y -= 26;

  // Project 2
  page.drawRectangle({
    x: marginX - 6,
    y: y - 82,
    width: maxWidth + 12,
    height: 96,
    color: warmBox,
    borderColor: softRule,
    borderWidth: 0.7,
  });
  page.drawText("RoboFiesta — Robotics Fest Website", {
    x: marginX + 4,
    y,
    size: 10.6,
    font: fontBold,
    color: charcoal,
  });
  y -= 14;
  page.drawText("Tech Stack: HTML, CSS, JavaScript", {
    x: marginX + 4,
    y,
    size: 9,
    font: fontBold,
    color: gold,
  });
  y -= 14;
  drawParagraph(
    "A responsive website designed for a robotics festival to deliver event information, schedules, registration interface, and an engaging mobile-friendly visitor experience with UI animations.",
    9.4,
    13,
    charcoal,
    fontRegular,
    4
  );
  y -= 14;

  // Practical Development Focus
  drawSectionHeader("Practical Development & Focus Areas");
  drawParagraph(
    "• Building practical software engineering and AI/ML experience through academic coursework, self-directed technical projects, and collaborative code workflows on GitHub."
  );
  drawParagraph(
    "• Target Roles: Software Developer, AI/ML Engineer, Full-Stack Developer, Software Development Intern, AI/ML Intern."
  );

  // Footer rule
  page.drawLine({
    start: { x: marginX, y: 42 },
    end: { x: marginX + maxWidth, y: 42 },
    thickness: 0.7,
    color: softRule,
  });
  page.drawText("Abhishek J.  ·  B.E. Computer Science & Engineering  ·  BIET, Davangere", {
    x: marginX,
    y: 26,
    size: 8.5,
    font: fontRegular,
    color: muted,
  });

  const pdfBytes = await doc.save();
  const outPath = path.join(process.cwd(), "public", "Abhishek_J_Resume.pdf");
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated resume PDF at ${outPath} (${pdfBytes.length} bytes)`);
}

generateResume().catch((err) => {
  console.error(err);
  process.exit(1);
});
