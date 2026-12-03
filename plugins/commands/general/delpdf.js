// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["delpdf"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
          
            if (args.length < 1) return replygcxlicon('❌ Enter the name of the PDF to delete');
            let teks = `${text}`;
            {
                if (!DocXlicon.includes(teks)) return replygcxlicon("❌ This name does not exist in the database");
                let wanu = DocXlicon.indexOf(teks);
                DocXlicon.splice(wanu, 1);
                fs.writeFileSync('./XliconMedia/database/doc.json', JSON.stringify(DocXlicon));
                fs.unlinkSync(`./XliconMedia/doc/${teks}.pdf`);
                replygcxlicon(`✅ Successfully deleted PDF: ${teks}`);
            }
          }
          
  }
}

module.exports = { commands, handler };
