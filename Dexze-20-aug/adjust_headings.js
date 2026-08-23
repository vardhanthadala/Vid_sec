const fs = require('fs');
let html = fs.readFileSync('services-2.html', 'utf8');

// Increase heading sizes back up slightly
html = html.replace(/clamp\(28px, 3\.8vw, 52px\)/g, 'clamp(32px, 4.2vw, 58px)');
html = html.replace(/clamp\(26px, 4vw, 50px\)/g, 'clamp(29px, 4.5vw, 58px)');
html = html.replace(/clamp\(26px, 4vw, 54px\)/g, 'clamp(29px, 4.5vw, 62px)');
html = html.replace(/clamp\(20px, 2\.5vw, 30px\)/g, 'clamp(22px, 2.8vw, 33px)');
html = html.replace(/clamp\(18px, 1\.8vw, 26px\)/g, 'clamp(19px, 1.9vw, 28px)');

// Increase description sizes slightly
html = html.replace(/font-size: 17px/g, 'font-size: 19px'); // the main bulky paragraphs
html = html.replace(/font-size: 15px; line-height: 1\.6/g, 'font-size: 16px; line-height: 1.6'); // the hero paragraph
html = html.replace(/font-size: 12px; line-height: 1\.4/g, 'font-size: 13px; line-height: 1.4'); // small card text

fs.writeFileSync('services-2.html', html, 'utf8');
console.log("Increased headings and descriptions slightly.");
