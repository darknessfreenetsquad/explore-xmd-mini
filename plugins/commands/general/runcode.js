// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["runcode"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        if (!text) return replygcxlicon(`Example: ${prefix + command} <JavaScript code>`);
    
        try {
            // Variable to capture console output
            let consoleOutput = '';
            const customConsole = {
                log: (...args) => {
                    consoleOutput += args.join(' ') + '\n'; // Capture console.log output
                }
            };
    
            // Wrap the code execution in a Function and pass in the custom console
            const codeFunction = new Function('console', text);
            let result = codeFunction(customConsole); // Execute the code
    
            // If the result is a Promise (async code), await it
            if (result instanceof Promise) {
                result = await result;
            }
    
            // Prepare the output message
            const output = consoleOutput ? `\n🖥️ *Console Output:*\n\`\`\`${consoleOutput}\`\`\`` : '';
            const resultMessage = result !== undefined ? `\n✅ *Execution Result:*\n\`\`\`${result}\`\`\`` : '';
    
            replygcxlicon(`${resultMessage}${output || ''}`);
        } catch (error) {
            // Return an error message if execution fails
            replygcxlicon(`❌ *Error:* \n\`\`\`${error.message}\`\`\``);
        }
    }
    
  }
}

module.exports = { commands, handler };
