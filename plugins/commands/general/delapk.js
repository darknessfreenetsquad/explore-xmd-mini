// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delapk"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
          
            if (args.length < 1) return replygcxlicon('❌ Enter the name of the apk to delete');
            let teks = `${text}`;
            {
                if (!ApkXlicon.includes(teks)) return replygcxlicon("❌ This name does not exist in the database");
                let wanu = ApkXlicon.indexOf(teks);
                ApkXlicon.splice(wanu, 1);
                fs.writeFileSync('./XliconMedia/database/apk.json', JSON.stringify(ApkXlicon));
                fs.unlinkSync(`./XliconMedia/apk/${teks}.apk`);
                replygcxlicon(`✅ Successfully deleted Apk: ${teks}`);
            }
          }
          
  }
}

module.exports = { commands, handler };
