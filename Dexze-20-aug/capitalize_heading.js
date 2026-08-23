const fs = require('fs');
let html = fs.readFileSync('service.html', 'utf8');

const target1 = '<span style="color: #000;">Our';
const replacement1 = '<span style="color: #000;">OUR';

if (html.includes(target1)) {
    html = html.replace(target1, replacement1);
} else {
    console.log("Could not find target1");
}

if (html.includes('Expertise')) {
    html = html.replace(/Expertise\s+<\/span>/, 'EXPERTISE\n                                            </span>');
} else {
    console.log("Could not find target2");
}

fs.writeFileSync('service.html', html, 'utf8');
console.log("Replaced heading with capital letters.");
