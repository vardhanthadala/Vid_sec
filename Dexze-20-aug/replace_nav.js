const fs = require('fs');
const path = require('path');

const newDropdownHTML = `                                        <li class="menu-item-has-children custom-dropdown-container">
                                            <a href="javascript:void(0);"><span class="hover-text-wrap" data-hover="Services"><span class="hover-text">Services</span></span></a>
                                            <ul class="custom-mega-menu">
                                                <li>
                                                    <a href="service.html" class="custom-mega-item">
                                                        <div class="custom-mega-icon">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                                                        </div>
                                                        <div class="custom-mega-text">
                                                            <span class="custom-mega-title">Marketing Services</span>
                                                            <span class="custom-mega-subtitle">Grow your brand online</span>
                                                        </div>
                                                    </a>
                                                </li>
                                                <div class="custom-mega-menu-divider"></div>
                                                <li>
                                                    <a href="services-2.html" class="custom-mega-item">
                                                        <div class="custom-mega-icon">
                                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                                                        </div>
                                                        <div class="custom-mega-text">
                                                            <span class="custom-mega-title">Technology Services</span>
                                                            <span class="custom-mega-subtitle">Custom tech solutions</span>
                                                        </div>
                                                    </a>
                                                </li>
                                            </ul>
                                        </li>`;

const files = fs.readdirSync(__dirname).filter(f => f.endsWith('.html'));

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    
    // Use regex to match the exact two `li` elements and replace them.
    // The previous structure was:
    // <li class="menu-item-has-children"><a href="service.html"><span class="hover-text-wrap" data-hover="Services"><span class="hover-text">Services</span></span></a></li>
    // <li class="menu-item-has-children services2-nav-item" style="display: none;"><a href="services-2.html"><span class="hover-text-wrap" data-hover="Services-2"><span class="hover-text">Services-2</span></span></a></li>
    
    const regex = /<li class="menu-item-has-children">\s*<a href="service\.html">.*?<\/li>\s*<li class="menu-item-has-children services2-nav-item"[^>]*>\s*<a href="services-2\.html">.*?<\/li>/gs;
    
    if (regex.test(content)) {
        content = content.replace(regex, newDropdownHTML);
        fs.writeFileSync(file, content, 'utf8');
        console.log(`Updated ${file}`);
    } else {
        // Fallback for cases without services2-nav-item class or inline styles
        const fallbackRegex = /<li class="menu-item-has-children">\s*<a href="service\.html">.*?<\/li>\s*<li class="menu-item-has-children[^>]*>\s*<a href="services-2\.html">.*?<\/li>/gs;
        if (fallbackRegex.test(content)) {
            content = content.replace(fallbackRegex, newDropdownHTML);
            fs.writeFileSync(file, content, 'utf8');
            console.log(`Updated ${file} (fallback match)`);
        }
    }
});

