const fs = require('fs');

const cssToAppend = `
/* Custom Services Dropdown (Side-by-Side with Vertical Line) */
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
}
`;

fs.appendFileSync('assets/css/main.css', cssToAppend, 'utf8');
console.log('CSS appended to main.css');
