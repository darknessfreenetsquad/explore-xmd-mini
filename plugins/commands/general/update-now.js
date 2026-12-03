// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["update-now"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    { 
        if (!XliconTheCreator) { 
            return replygcxlicon('❌ You are not authorized to use this command.');
        }
    
        // Update the paths to writable locations outside the current directory
        const zipUrl = 'https://github.com/salmanytofficial/EXPLORE-MINI/archive/refs/heads/main.zip';
        const tempZipPath = path.join(__dirname, '../temp.zip'); // Store in the parent directory
        const extractPath = path.join(__dirname, '../temp_extract'); // Store in the parent directory
    
        try {
            XliconStickWait(); // Show wait sticker
    
            // Step 1: Download the ZIP file
            const writer = fs.createWriteStream(tempZipPath);
            https.get(zipUrl, (response) => response.pipe(writer));
    
            writer.on('finish', () => {
                console.log('✅ ZIP file downloaded successfully.');
    
                // Step 2: Check ZIP file integrity (basic size check)
                const zipSize = fs.statSync(tempZipPath).size;
                if (zipSize === 0) {
                    console.error('❌ ZIP file is empty. Aborting extraction.');
                    return replygcxlicon('❌ ZIP file is empty. Please try again later.');
                }
    
                // Ensure the extraction directory exists
                if (!fs.existsSync(extractPath)) {
                    fs.mkdirSync(extractPath, { recursive: true });
                }
    
                // Step 3: Extract the ZIP file
                try {
                    const unzip = unzipper.Extract({ path: extractPath });
                    fs.createReadStream(tempZipPath).pipe(unzip);
    
                    unzip.on('close', () => {
                        console.log('✅ ZIP file extracted successfully.');
    
                        // Step 4: Update files
                        const files = fs.readdirSync(extractPath);
    
                        for (const file of files) {
                            const currentPath = path.join(extractPath, file);
                            const destPath = path.join(__dirname, '../', file); // Adjusted destination path (parent directory)
    
                            const stat = fs.statSync(currentPath);
    
                            if (stat.isDirectory()) {
                                if (!fs.existsSync(destPath)) {
                                    fs.mkdirSync(destPath);
                                }
                                const innerFiles = fs.readdirSync(currentPath);
                                innerFiles.forEach(innerFile => {
                                    const innerFilePath = path.join(currentPath, innerFile);
                                    const innerDestPath = path.join(destPath, innerFile);
                                    fs.copyFileSync(innerFilePath, innerDestPath);
                                    console.log(`Updated: ${innerFile}`);
                                });
                            } else {
                                fs.copyFileSync(currentPath, destPath);
                                console.log(`Updated: ${file}`);
                            }
                        }
    
                        console.log('✅ Files updated successfully.');
    
                        // Step 5: Clean up
                        fs.unlinkSync(tempZipPath);
                        fs.rmSync(extractPath, { recursive: true, force: true });
                        console.log('🧹 Temporary files cleaned.');
    
                        // Step 6: Restart the bot
                        replygcxlicon('🚀 Bot has been updated. Restarting...');
                        sleep(3000); // Optional delay before restarting
                        process.exit();
                    });
    
                    unzip.on('error', (err) => {
                        console.error('❌ Error during extraction:', err);
                        if (err.code !== 'FILE_ENDED') {
                            replygcxlicon('❌ Failed to extract the ZIP. Please try again later.');
                        }
                    });
                } catch (extractError) {
                    console.error('❌ Error during extraction process:', extractError);
                    replygcxlicon('❌ Failed to extract the ZIP. Please try again later.');
                }
            });
    
            writer.on('error', (err) => {
                console.error('❌ Error downloading ZIP:', err);
                replygcxlicon('❌ Failed to download the ZIP. Please try again later.');
            });
    
        } catch (error) {
            console.error("❌ General error during update process:", error.message);
            replygcxlicon('❌ An error occurred during the update process.');
        }
    
        // Synchronous sleep function
        function sleep(ms) {
            const end = Date.now() + ms;
            while (Date.now() < end) {}
        }
    }
    
  }
}

module.exports = { commands, handler };
