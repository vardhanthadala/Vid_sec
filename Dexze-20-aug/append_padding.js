const fs = require('fs');
const cssToAppend = `
select.custom-select-arrow option {
    padding: 15px;
    font-size: 15px;
}
`;
fs.appendFileSync('assets/css/main.css', cssToAppend, 'utf8');
console.log('Appended padding for select options');
