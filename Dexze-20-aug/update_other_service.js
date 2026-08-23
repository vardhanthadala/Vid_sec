const fs = require('fs');

// 1. Update contact.html
let html = fs.readFileSync('contact.html', 'utf8');

// Add onchange to select
html = html.replace('<select class="td-input custom-select-arrow" name="service" id="service">', '<select class="td-input custom-select-arrow" name="service" id="service" onchange="toggleOtherService()">');

// Update 'Other' option
html = html.replace('<option value="Other">Other</option>', '<option value="other">Other (Specify below)</option>');

// Add the other-service-container HTML
const serviceSelectEnd = '                                                </select>\n                                            </div>';
const otherServiceContainer = `                                                </select>
                                            </div>
                                            <div class="col-12 mb-25" id="other-service-container" style="display: none;">
                                                <label for="other_service">Specify Service</label>
                                                <input class="td-input" name="other_service" id="other_service" type="text" placeholder="Enter the service you are looking for">
                                            </div>`;
html = html.replace(serviceSelectEnd, otherServiceContainer);

// Add toggleOtherService() function
const jsToInsert = `
                                                function toggleOtherService() {
                                                    var serviceSelect = document.getElementById("service");
                                                    var otherServiceContainer = document.getElementById("other-service-container");
                                                    if (serviceSelect.value === "other") {
                                                        otherServiceContainer.style.display = "block";
                                                        otherServiceContainer.style.opacity = 0;
                                                        let opacity = 0;
                                                        let interval = setInterval(function() {
                                                            if (opacity < 1) {
                                                                opacity += 0.1;
                                                                otherServiceContainer.style.opacity = opacity;
                                                            } else {
                                                                clearInterval(interval);
                                                            }
                                                        }, 20);
                                                    } else {
                                                        otherServiceContainer.style.display = "none";
                                                    }
                                                }
                                                function toggleCustomBudget() {`;
html = html.replace('function toggleCustomBudget() {', jsToInsert);

fs.writeFileSync('contact.html', html, 'utf8');
console.log('Updated contact.html');

// 2. Update assets/mail.php
let mailPhp = fs.readFileSync('assets/mail.php', 'utf8');
const mailPhpUpdate = `$service = trim($_POST["service"]);
        $other_service = trim($_POST["other_service"]);
        $final_service = ($service === 'other' && !empty($other_service)) ? $other_service : $service;
        
        $budget = trim($_POST["budget"]);`;
mailPhp = mailPhp.replace(`$service = trim($_POST["service"]);
        
        $budget = trim($_POST["budget"]);`, mailPhpUpdate);

mailPhp = mailPhp.replace('$email_content .= "Service: $service\\n\\n";', '$email_content .= "Service: $final_service\\n\\n";');

fs.writeFileSync('assets/mail.php', mailPhp, 'utf8');
console.log('Updated assets/mail.php');
