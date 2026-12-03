// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["update-repo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!XliconTheCreator) { 
            return replygcxlicon('You are not authorized to use this command.');
        }
    
        if (!XliconTheCreator) return XliconStickOwner();
    
        const token = process.env.GITHUB_TOKEN;
        if (!token) return replygcxlicon('GITHUB_TOKEN is not configured.');
    
        const repoOwner = process.env.GITHUB_REPO_OWNER || 'darknessfreenetsquad';
        const repoName = process.env.GITHUB_REPO_NAME || 'explore-xmd-mini';
        const commitFile = './current_commit.txt'; // File to store the latest commit SHA
    
        try {
            // Fetch the latest commit details from the repository
            const response = await axios.get(`https://api.github.com/repos/${repoOwner}/${repoName}/commits`, {
                headers: {
                    'Authorization': `token ${token}`
                }
            });
    
            const latestCommitSha = response.data[0].sha; // Latest commit SHA
    
            let storedCommitSha = '';
            try {
                // Read the stored commit SHA from current_commit.txt
                storedCommitSha = await fs.promises.readFile(commitFile, 'utf8');
            } catch (err) {
                console.log("No current_commit.txt found, assuming first run.");
            }
    
            // Check if the latest commit is different from the stored one
            if (latestCommitSha !== storedCommitSha) {
                replygcxlicon('A new commit has been made. Update your bot!');
    
                // Fetch the commit details for the latest commit
                const commitDetails = await axios.get(`https://api.github.com/repos/${repoOwner}/${repoName}/commits/${latestCommitSha}`, {
                    headers: {
                        'Authorization': `token ${token}`
                    }
                });
    
                // Extract the changed files from the commit
                const changedFiles = commitDetails.data.files;
    
                let changedFilesList = 'The following files have changed:\n';
                changedFiles.forEach(file => {
                    changedFilesList += `- ${file.filename} (${file.status})\n`;
                });
    
                replygcxlicon(changedFilesList);
    
                // List all files in the repository and update them if needed
                const filesResponse = await axios.get(`https://api.github.com/repos/${repoOwner}/${repoName}/contents`, {
                    headers: {
                        'Authorization': `token ${token}`
                    }
                });
    
                for (let file of filesResponse.data) {
                    if (file.type === 'file') {
                        const fileUrl = file.download_url;
                        const filePath = file.path;
    
                        try {
                            const fileResponse = await axios.get(fileUrl);
                            // Save the updated content to the local file
                            fs.writeFileSync(`./${filePath}`, fileResponse.data);
                            console.log(`${filePath} updated successfully.`);
                        } catch (fileError) {
                            console.error(`Error downloading the update for ${filePath}:`, fileError);
                        }
                    }
                }
    
                // Store the latest commit SHA
                await fs.promises.writeFile(commitFile, latestCommitSha, 'utf8');
                
                // Notify the user and restart the bot
                replygcxlicon('Bot has been updated. Restarting...');
    
                // Optional delay before restart
                await sleep(3000);
    
                // Restart the bot
                process.exit();
                
                // This will be logged after the bot restarts (on the next run)
                console.log('Bot restarted successfully and is now running the latest version.');
                replygcxlicon('Bot has been successfully updated and restarted.');
            } else {
                replygcxlicon('You are using the latest version of the bot.');
            }
        } catch (error) {
            console.error("Error checking for updates:", error.response ? error.response.data : error.message);
            replygcxlicon('Failed to check for updates. Please try again later.');
        }
    }
    
  }
}

module.exports = { commands, handler };
