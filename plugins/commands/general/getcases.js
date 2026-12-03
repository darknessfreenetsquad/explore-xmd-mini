// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["getcases","casenames"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!XliconTheCreator) return XliconStickOwner(); // Check if the command is from the owner
    
      try {
          const fs = require('fs');
          const fileContent = fs.readFileSync("XliconV4.js").toString();
          const caseNames = fileContent
              .match(/case\s*'([^']+)'/g) // Match all case lines
              .map(caseLine => caseLine.replace(/case\s*'([^']+)'/, '$1')); // Extract case names
    
          // Add list symbols before each case
          const formattedCases = caseNames.map((caseName, index) => `${listv[index % listv.length]} ${caseName}`);
    
          replygcxlicon(`🗂️ *Available Cases:* \n${formattedCases.join('\n')}`);
      } catch (err) {
          replygcxlicon(`❌ Error fetching case names: ${err.message}`);
      }
    }
    
  }
}

module.exports = { commands, handler };
