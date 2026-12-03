// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delzip"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
            if (args.length < 1) return replygcxlicon('❌ Enter the text in the zip list');
            let teks = `${text}`;
            {
                if (!ZipXlicon.includes(teks)) return replygcxlicon("❌ This name does not exist in the database");
                let wanu = ZipXlicon.indexOf(teks);
                ZipXlicon.splice(wanu, 1);
                fs.writeFileSync('./XliconMedia/database/zip.json', JSON.stringify(ZipXlicon));
                fs.unlinkSync(`./XliconMedia/zip/${teks}.zip`);
                replygcxlicon(`✅ Successfully deleted zip ${teks}`);
            }
          }
          
  }
}

module.exports = { commands, handler };
