const fs = require('fs');
let html = fs.readFileSync('services-2.html', 'utf8');

const targetStyle = 'font-size: clamp(22px, 2.8vw, 33px); font-weight: 500; color: #ffffff; line-height: 1.2; margin-bottom: 16px; letter-spacing: -1.5px;';
const newStyle = targetStyle + ' word-spacing: 5px;';

if (html.includes(targetStyle)) {
    html = html.split(targetStyle).join(newStyle);
    fs.writeFileSync('services-2.html', html, 'utf8');
    console.log("Added word-spacing to core expertise headings.");
} else {
    console.log("Could not find the target h3 style.");
}
