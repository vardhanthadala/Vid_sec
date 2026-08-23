const fs = require('fs');

const cssFile = 'assets/css/main.css';
let mainCss = fs.readFileSync(cssFile, 'utf8');

const replacement = `
.custom-mega-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 12px 12px 12px 20px; /* little breathing space left side */
    border-radius: 8px;
    transition: background 0.3s ease;
    text-decoration: none;
    background: #ffffff;
    width: 200px;
}

.custom-mega-item:hover {
    background: #fafafa;
}

.custom-mega-icon {
    width: 36px;
    height: 36px;
    border-radius: 8px;
    background: #ffffff;
    border: 1px solid #eaeaea;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
    margin-left: 0;
    color: #000;
}

.custom-mega-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    text-align: left;
    margin-left: 0;
    padding-left: 0;
}

.custom-mega-title {
    font-size: 13px;
    font-weight: 700;
    color: #111;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-left: 0;
    text-align: left;
}

.custom-mega-subtitle {
    font-size: 10px;
    color: #888;
    line-height: 1.4;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0px;
    margin-left: 0;
    text-align: left;
}
`;

mainCss = mainCss.replace(/\.custom-mega-item \{[\s\S]*?\.custom-mega-menu-divider/g, replacement.trim() + '\n\n.custom-mega-menu-divider');

fs.writeFileSync(cssFile, mainCss, 'utf8');
console.log('Aligned left and added breathing space.');
