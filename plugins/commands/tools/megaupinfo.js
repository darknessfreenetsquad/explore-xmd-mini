// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["megaupinfo","megainfo"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (!text) return replygcxlicon(`Usage: ${prefix + command} <megaup.net URL>`);
      try {
        const result = await megaupInfo(text);
        const data = result.data || {};
        return replygcxlicon(`MegaUp metadata\n\nFile: ${data.filename || 'Unknown'}\nSize: ${data.size || 'Unknown'}\nPage: ${data.pageUrl || text}\n\nDownload handling is not enabled because the provider may require Cloudflare browser clearance.`);
      } catch (error) {
        console.error('[OmegaTech MegaUp] ', error.message);
        return replygcxlicon('MegaUp metadata is temporarily unavailable or the URL is invalid.');
      }
    }
    
  }
}

module.exports = { commands, handler };
