const fs = require('fs');

let html = fs.readFileSync('contact.html', 'utf8');

const regex = /<div class="col-12 mb-25">\s*<label for="service">Service<\/label>[\s\S]*?<input class="td-input" name="custom_budget" id="custom_budget" type="text" placeholder="Enter your custom budget \(e.g\. ₹1,50,000\)">\s*<\/div>/g;

const replacement = `<div class="col-12 mb-25">
                                                <label for="service">Service</label>
                                                <select class="td-input custom-select-arrow" name="service" id="service">
                                                    <option value="" disabled selected>Select a service</option>
                                                    <option value="Logos and Branding">Logos and Branding</option>
                                                    <option value="Product Designing">Product Designing</option>
                                                    <option value="Apps Development">Apps Development</option>
                                                    <option value="Digital Marketing">Digital Marketing</option>
                                                    <option value="Web Development">Web Development</option>
                                                    <option value="UI/UX Design">UI/UX Design</option>
                                                    <option value="Video Production">Video Production</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                            <div class="col-12 mb-25">
                                                <label for="budget">Budget</label>
                                                <select class="td-input custom-select-arrow" name="budget" id="budget" onchange="toggleCustomBudget()">
                                                    <option value="" disabled selected>Select your budget</option>
                                                    <option value="Less than $500">Less than $500</option>
                                                    <option value="$500 - $1,500">$500 - $1,500</option>
                                                    <option value="$1,500 - $3,000">$1,500 - $3,000</option>
                                                    <option value="$3,000 - $5,000">$3,000 - $5,000</option>
                                                    <option value="$5,000+">$5,000+</option>
                                                    <option value="custom">Custom (Specify below)</option>
                                                </select>
                                            </div>
                                            <div class="col-12 mb-25" id="custom-budget-container" style="display: none;">
                                                <label for="custom_budget">Custom Budget</label>
                                                <input class="td-input" name="custom_budget" id="custom_budget" type="text" placeholder="Enter your custom budget (e.g. $1,500)">
                                            </div>`;

if (regex.test(html)) {
    html = html.replace(regex, replacement);
    fs.writeFileSync('contact.html', html, 'utf8');
    console.log('Replaced service and budget fields successfully.');
} else {
    console.log('Could not find the target string in contact.html');
}
