const fs = require('fs');
let html = fs.readFileSync('service.html', 'utf8');

const regex = /<span style="color: #000;">OUR\s*<video loop="" muted="" autoplay="" playsinline="">\s*<source src="https:\/\/themedox\.com\/videos\/parody-video\.mp4"\s*type="video\/mp4">\s*<\/video>\s*<\/span>/;

const replacement = `<span style="color: #000; display: inline-flex; align-items: center; gap: 20px;">
                                                <span style="margin-left: 150px;">OUR</span>
                                                <video loop="" muted="" autoplay="" playsinline="" style="margin-top: 0;">
                                                    <source src="https://themedox.com/videos/parody-video.mp4" type="video/mp4">
                                                </video>
                                            </span>`;

if (regex.test(html)) {
    html = html.replace(regex, replacement);
    fs.writeFileSync('service.html', html, 'utf8');
    console.log("Successfully aligned OUR and restored video visibility.");
} else {
    console.log("Regex did not match.");
}
