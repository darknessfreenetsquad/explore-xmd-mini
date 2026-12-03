// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["epcurrency","convertcurrency"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      if (text.toLowerCase() === 'list') {
        try {
          const result = await eliteCurrencyList();
          const currencies = (result.currencies || []).slice(0, 40).map(item => `${item.iso_code}: ${item.name}`).join('\n');
          return replygcxlicon(`Available currencies (first 40)\n\n${currencies || 'No currencies returned.'}\n\nTotal: ${result.count || result.currencies?.length || 0}\nProvider: EliteProTech`);
        } catch (error) {
          console.error('[EliteProTech Currency List] ', error.message);
          return replygcxlicon('Currency list is temporarily unavailable.');
        }
      }
      const [amount, from, to] = text.trim().split(/\s+/);
      if (!amount || !from || !to) return replygcxlicon(`Usage: ${prefix + command} <amount> <from> <to>\nExample: ${prefix + command} 100 USD ZAR\nOr: ${prefix + command} list`);
      try {
        const result = await eliteConvertCurrency(amount, from, to);
        return replygcxlicon(`Currency conversion\n\n${result.amount} ${result.from} = ${result.converted} ${result.to}\nRate: ${result.rate}\nDate: ${result.date || 'today'}\nProvider: EliteProTech`);
      } catch (error) {
        console.error('[EliteProTech Currency] ', error.message);
        return replygcxlicon('Currency conversion failed. Check the amount and three-letter currency codes.');
      }
    }
    
  }
}

module.exports = { commands, handler };
