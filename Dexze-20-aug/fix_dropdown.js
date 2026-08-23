const fs = require('fs');

// Append CSS to fix left padding on the select box and its options
const cssToAppend = `
select.custom-select-arrow {
    padding-left: 20px !important;
}
select.custom-select-arrow option {
    padding-left: 20px !important;
}
`;
fs.appendFileSync('assets/css/main.css', cssToAppend, 'utf8');

// Update contact.html to reasonable budgets
let contactHtml = fs.readFileSync('contact.html', 'utf8');
const newOptions = `                                                    <option value="" disabled selected>Select your budget</option>
                                                    <option value="Less than ₹25,000">Less than ₹25,000</option>
                                                    <option value="₹25,000 - ₹50,000">₹25,000 - ₹50,000</option>
                                                    <option value="₹50,000 - ₹1,00,000">₹50,000 - ₹1,00,000</option>
                                                    <option value="₹1,00,000 - ₹2,50,000">₹1,00,000 - ₹2,50,000</option>
                                                    <option value="₹2,50,000+">₹2,50,000+</option>
                                                    <option value="custom">Custom (Specify below)</option>`;

const regex = /<option value="" disabled selected>Select your budget<\/option>[\s\S]*?<option value="custom">Custom \(Specify below\)<\/option>/g;
contactHtml = contactHtml.replace(regex, newOptions);

fs.writeFileSync('contact.html', contactHtml, 'utf8');
console.log('Padding and budgets updated.');
