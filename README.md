JSON → PDF Resume Generator

A powerful CLI tool that converts structured JSON data into a clean, professional two-column PDF resume using Node.js and PDFKit.
Designed with layout precision, theming flexibility, and multipage stability in mind.

🚀 Features
✨ Professional Layout Engine

Two-column design with a fixed sidebar and flexible main content.

Multi-page support with automatic content flowing & consistent layout across pages.

Smart grouping: Prevents headers or job titles from being left alone at the page bottom (no “orphans”).

🎨 Theming, Styling & i18n

Fully customizable colors, fonts, and section titles via JSON.

Optional internationalization support through dynamic label mapping.

Sidebar + content theming built directly into your input configuration.

📐 Precision Rendering

Uses buffered pages to draw sidebars on all pages before rendering main content.

Pixel-accurate positioning with a custom layout engine that tracks cursor positions per column.

🖼️ Crisp Vector Icons

Icons (phone, mail, location, calendar) are drawn using SVG path data, not emoji.

Ensures perfect rendering on all platforms without font dependency.

🛠️ Setup & Installation

Clone the repository

git clone https://github.com/Rohitjiagarwal/resume-pdf-generator.git
cd resume-pdf-generator


Install dependencies

npm install


Add required fonts
Ensure the following are present inside assets/fonts/:

Roboto-Regular.ttf

Roboto-Bold.ttf

Roboto-Italic.ttf

📖 Usage

Generate a PDF resume by providing input JSON and output PDF paths:

node src/generator.js --input samples/longText.json --out output/sample-long.pdf

📂 Sample Inputs Included
File	Purpose
samples/lois-short.json	Standard one-page resume
samples/lois-long.json	Demonstrates multipage flow
samples/edge-case.json	Stress testing with long blocks & special characters
samples/SinglePage.json	Compact resume test
samples/OptionStyling.json	Shows advanced theming & styling

💡 Architectural / Design Decisions
1. Buffered Page Rendering

Instead of letting PDFKit auto-add pages (which can break column layouts), the renderer uses:

bufferPages: true


This enables:

Drawing sidebar on all pages first

Jumping between pages to sync content

Perfect column alignment across multiple pages

2. Manual Height Calculation

To prevent awkward breaks:

Each section (e.g., job experience block) is measured before printing.

If it doesn't fit the remaining space, a new page is created proactively.

This ensures:

No cut text

No orphaned headers

Clean visual grouping

3. Vector Icons Instead of Emoji

Emoji vary by OS → inconsistent PDFs.
Solution: SVG path icons that render identically on Windows, macOS, and Linux.

4. Custom Layout Engine

layout.js manages:

Independent X/Y cursors for sidebar & main column

Page breaks, spacing, padding

Consistent margins across pages

Reusable render functions (sections, headings, blocks)


⚠️ Limitations

Currently only supports left-sidebar layout.
No drag-and-drop GUI — intended as a CLI developer tool.