const fs = require('fs');

const cssToReplace = `/* Custom Services Dropdown (Side-by-Side with Vertical Line) */
.custom-dropdown-container {
    position: relative;
}

.custom-dropdown-container:hover .custom-mega-menu {
    opacity: 1;
    visibility: visible;
    transform: translateY(0);
}

.custom-mega-menu {
    position: absolute;
    top: 100%;
    left: 50%;
    transform: translateX(-50%) translateY(15px);
    width: max-content;
    background: #ffffff;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
    border-radius: 12px;
    padding: 24px;
    display: flex;
    flex-direction: row;
    gap: 24px;
    align-items: stretch;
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
    padding: 16px;
    border-radius: 8px;
    transition: background 0.3s ease;
    text-decoration: none;
    min-width: 200px;
}

.custom-mega-item:hover {
    background: #f8f9fa;
}

.custom-mega-icon {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: #fdfdfd;
    border: 1px solid #f1f1f1;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 16px;
    color: #000;
}

.custom-mega-title {
    font-size: 16px;
    font-weight: 600;
    color: #111;
    margin-bottom: 6px;
    text-transform: capitalize;
}

.custom-mega-subtitle {
    font-size: 13px;
    color: #666;
    line-height: 1.4;
}

.custom-mega-menu-divider {
    width: 1px;
    background: #eaeaea;
    margin: 0;
}

/* Ensure mobile menu works correctly */
.tdmobile__menu .custom-mega-menu {
    position: static;
    transform: none;
    width: 100%;
    flex-direction: column;
    box-shadow: none;
    padding: 15px 0 0 0;
    border: none;
    gap: 10px;
    display: none;
}
.tdmobile__menu .custom-dropdown-container.open .custom-mega-menu {
    display: flex;
}
.tdmobile__menu .custom-mega-menu-divider {
    width: 100%;
    height: 1px;
    margin: 10px 0;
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

let mainCss = fs.readFileSync('assets/css/main.css', 'utf8');
if (mainCss.includes(cssToReplace)) {
    mainCss = mainCss.replace(cssToReplace, newCss);
    fs.writeFileSync('assets/css/main.css', mainCss, 'utf8');
    console.log('CSS replaced successfully.');
} else {
    // Maybe we just replace everything after `/* Custom Services Dropdown`
    const parts = mainCss.split('/* Custom Services Dropdown');
    if(parts.length > 1) {
        mainCss = parts[0] + newCss;
        fs.writeFileSync('assets/css/main.css', mainCss, 'utf8');
        console.log('CSS replaced with split fallback.');
    } else {
        fs.appendFileSync('assets/css/main.css', newCss, 'utf8');
        console.log('CSS appended instead.');
    }
}

// Now replace HTML
const oldHTMLRegex = /<li class="menu-item-has-children custom-dropdown-container">.*?<\/ul>\s*<\/li>/gs;

const newHTML = `<li class="menu-item-has-children custom-dropdown-container">
    <a href="javascript:void(0);" class="services-toggle" onclick="this.parentElement.classList.toggle('active')">
        <span class="hover-text-wrap" data-hover="Services"><span class="hover-text">Services</span></span>
        <i class="fa fa-angle-down dropdown-arrow"></i>
    </a>
    <ul class="custom-mega-menu">
        <li>
            <a href="service.html" class="custom-mega-item">
                <div class="custom-mega-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><circle cx="12" cy="12" r="6"></circle><circle cx="12" cy="12" r="2"></circle></svg>
                </div>
                <div class="custom-mega-text">
                    <span class="custom-mega-title">MARKETING SERVICES</span>
                    <span class="custom-mega-subtitle">BRAND STRATEGY & DIGITAL MARKETING</span>
                    <i class="fa fa-angle-right item-arrow"></i>
                </div>
            </a>
        </li>
        <li class="custom-mega-menu-divider"></li>
        <li>
            <a href="services-2.html" class="custom-mega-item">
                <div class="custom-mega-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                </div>
                <div class="custom-mega-text">
                    <span class="custom-mega-title">TECHNOLOGY SERVICES</span>
                    <span class="custom-mega-subtitle">CUSTOM TECH SOLUTIONS</span>
                    <i class="fa fa-angle-right item-arrow"></i>
                </div>
            </a>
        </li>
    </ul>
</li>`;

const files = fs.readdirSync('.').filter(f => f.endsWith('.html'));
files.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    if (content.match(oldHTMLRegex)) {
        content = content.replace(oldHTMLRegex, newHTML);
        fs.writeFileSync(f, content, 'utf8');
        console.log(`Updated HTML in ${f}`);
    }
});

// Remove document click listener to close dropdown if not already present
let jsContent = fs.readFileSync('assets/js/main.js', 'utf8');
if (!jsContent.includes('document.addEventListener("click"')) {
    jsContent += `

// Close dropdown when clicking outside
document.addEventListener("click", function(event) {
    var isClickInside = event.target.closest('.custom-dropdown-container');
    if (!isClickInside) {
        var dropdowns = document.querySelectorAll('.custom-dropdown-container.active');
        dropdowns.forEach(function(el) {
            el.classList.remove('active');
        });
    }
});
`;
    fs.writeFileSync('assets/js/main.js', jsContent, 'utf8');
    console.log('Added JS click outside logic');
}
