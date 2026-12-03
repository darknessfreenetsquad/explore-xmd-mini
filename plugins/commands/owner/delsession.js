// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delsession"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        try {
          const { exec } = require('child_process'); // Ensure this is declared before usage
          XliconStickWait(); // Notify the user of processing
      
          const command = "find session -type f ! -name 'creds.json' -delete";
      
          // Execute the shell command
          exec(command, (error, stdout, stderr) => {
            if (error) {
              console.error(`Error executing command: ${error.message}`);
              return replygcxlicon('Failed to delete session files.');
            }
      
            if (stderr) {
              console.warn(`Warning: ${stderr}`);
              return replygcxlicon('Session cleanup completed, but there were warnings.');
            }
      
            replygcxlicon('Session files deleted successfully!');
          });
        } catch (error) {
          console.error(`Unexpected error: ${error.message}`);
          replygcxlicon('An unexpected error occurred.');
        }
      }
      
  }
}

module.exports = { commands, handler };
