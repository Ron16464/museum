const puppeteer = require('puppeteer');
const fs = require('fs');

(async () => {
    console.log("Starting Puppeteer...");
    // Launch browser (no sandbox for container compatibility)
    const browser = await puppeteer.launch({
        args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();

    // 1. Capture Console Logs
    page.on('console', msg => console.log('PAGE LOG:', msg.text()));

    // 2. Capture Network Failures
    page.on('requestfailed', request => {
        console.log(`PAGE REQUEST FAILED: ${request.url()} - ${request.failure().errorText}`);
    });

    try {
        console.log("Navigating to localhost:3000/admin/ingest...");
        await page.goto('http://localhost:3000/admin/ingest', { waitUntil: 'networkidle2' });

        console.log("Page loaded. checking title...");
        const title = await page.title();
        console.log("Title:", title);

        // 3. Upload File
        console.log("Uploading file...");
        // Find the file input
        const fileInput = await page.$('input[type="file"]');
        if (!fileInput) throw new Error("File input not found!");

        // Use downloaded test-image.jpg
        const filePath = process.cwd() + '/test-image.jpg';
        if (!fs.existsSync(filePath)) {
            throw new Error("test-image.jpg not found! Run wget first.");
        }

        await fileInput.uploadFile(filePath);
        console.log("File selected in input.");

        // 4. Click Button
        console.log("Clicking Upload Button...");
        // We changed the button to strictly be a button tag
        const button = await page.$('button.bg-black'); // The button has bg-black class
        if (!button) throw new Error("Upload button not found!");

        await button.click();
        console.log("Button clicked command sent.");

        // Wait for a bit to capture logs
        await new Promise(r => setTimeout(r, 5000));

        // Check for results
        const results = await page.$eval('body', el => el.innerText);
        console.log("Body text snapshot:", results.substring(0, 500));

    } catch (e) {
        console.error("Puppeteer Error:", e);
    } finally {
        await browser.close();
    }
})();
