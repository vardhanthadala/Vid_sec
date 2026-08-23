const fs = require('fs');

const cssToReplace = `/* Custom Services Dropdown (Vertical Layout with Click to Open) */
.custom-dropdown-container {
    position: relative;
}

.services-toggle {
    display: inline-flex !important;
    align-items: center;
    gap: 6px;
}

.dropdown-arrow {
    transition: transform 0.3s ease;
}

.custom-dropdown-container.active .dropdown-arrow {
    transform: rotate(180deg);
}

.custom-dropdown-container.active .custom-mega-menu {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
}

.custom-mega-menu {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(15px);
    width: 320px;
    background: #ffffff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 99;
    list-style: none;
    border: 1px solid #f0f0f0;
}

.custom-mega-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 20px;
    border-radius: 8px;
    transition: background 0.3s ease;
    text-decoration: none;
    background: #ffffff;
}

.custom-mega-item:hover {
    background: #fafafa;
}

.custom-mega-icon {
    width: 40px;
    height: 40px;
    border-radius: 8px;
    background: #ffffff;
    border: 1px solid #eaeaea;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 12px;
    color: #000;
}

.custom-mega-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.custom-mega-title {
    font-size: 14px;
    font-weight: 700;
    color: #111;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.custom-mega-subtitle {
    font-size: 11px;
    color: #888;
    line-height: 1.4;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 12px;
}

.item-arrow {
    font-size: 12px;
    color: #ccc;
    transition: transform 0.3s ease;
}

.custom-mega-item:hover .item-arrow {
    transform: translateX(3px);
    color: #888;
}

.custom-mega-menu-divider {
    height: 1px;
    width: 100%;
    background: #eaeaea;
    margin: 4px 0;
}

/* Ensure mobile menu works correctly */
.tdmobile__menu .custom-mega-menu {
    position: static;
    transform: none;
    width: 100%;
    flex-direction: column;
    box-shadow: none;
    padding: 10px 0 0 0;
    border: none;
    gap: 8px;
    display: none;
}
.tdmobile__menu .custom-dropdown-container.open .custom-mega-menu,
.tdmobile__menu .custom-dropdown-container.active .custom-mega-menu {
    display: flex;
    opacity: 1;
    visibility: visible;
}
.tdmobile__menu .custom-mega-menu-divider {
    height: 1px;
    margin: 4px 0;
}`;

const newCss = `/* Custom Services Dropdown (Vertical Layout with Click to Open) */
.custom-dropdown-container {
    position: relative;
}

.services-toggle {
    display: inline-flex !important;
    align-items: center;
    gap: 6px;
}

.dropdown-arrow {
    transition: transform 0.3s ease;
}

.custom-dropdown-container.active .dropdown-arrow {
    transform: rotate(180deg);
}

.custom-dropdown-container.active .custom-mega-menu {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
}

.custom-mega-menu {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(15px);
    width: max-content;
    background: #ffffff;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    padding: 12px;
    display: flex;
    flex-direction: row;
    gap: 12px;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 99;
    list-style: none;
    border: 1px solid #f0f0f0;
}

.custom-mega-item {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    padding: 12px;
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
    color: #000;
}

.custom-mega-text {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
}

.custom-mega-title {
    font-size: 13px;
    font-weight: 700;
    color: #111;
    margin-bottom: 4px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}

.custom-mega-subtitle {
    font-size: 10px;
    color: #888;
    line-height: 1.4;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 0px;
}

.custom-mega-menu-divider {
    width: 1px;
    height: auto;
    background: #eaeaea;
    margin: 4px 0;
}

/* Ensure mobile menu works correctly */
.tdmobile__menu .custom-mega-menu {
    position: static;
    transform: none;
    width: 100%;
    flex-direction: column;
    box-shadow: none;
    padding: 10px 0 0 0;
    border: none;
    gap: 8px;
    display: none;
}
.tdmobile__menu .custom-dropdown-container.open .custom-mega-menu,
.tdmobile__menu .custom-dropdown-container.active .custom-mega-menu {
    display: flex;
    opacity: 1;
    visibility: visible;
}
.tdmobile__menu .custom-mega-menu-divider {
    height: 1px;
    width: 100%;
    margin: 4px 0;
}`;

let mainCss = fs.readFileSync('assets/css/main.css', 'utf8');
if (mainCss.includes(cssToReplace)) {
    mainCss = mainCss.replace(cssToReplace, newCss);
    fs.writeFileSync('assets/css/main.css', mainCss, 'utf8');
    console.log('CSS replaced successfully.');
} else {
    // If exact match fails, try splitting
    const parts = mainCss.split('/* Custom Services Dropdown');
    if(parts.length > 1) {
        mainCss = parts[0] + newCss;
        fs.writeFileSync('assets/css/main.css', mainCss, 'utf8');
        console.log('CSS replaced with split fallback.');
    }
}

// Now replace HTML
const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    // Remove the arrows from the HTML
    content = content.replace(/<i class="fa fa-angle-right item-arrow"><\/i>/g, '');
    fs.writeFileSync(f, content, 'utf8');
    console.log(`Updated HTML in ${f}`);
});
