// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["addpdf"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
            if (!XliconTheCreator) return XliconStickOwner();
          
            if (args.length < 1) return replygcxlicon('📄 What is the name of the pdf?');
            let teks = `${text}`;
            {
                if (DocXlicon.includes(teks)) return replygcxlicon("❌ This name is already in use");
                let delb = await XliconBotInc.downloadAndSaveMediaMessage(quoted);
                DocXlicon.push(teks);
                await fsx.copy(delb, `./XliconMedia/doc/${teks}.pdf`);
                fs.writeFileSync('./XliconMedia/database/doc.json', JSON.stringify(DocXlicon));
                fs.unlinkSync(delb);
                replygcxlicon(`✅ Successfully added PDF\nTo check type ${prefix}listpdf`);
            }
          }
          
  }
}

module.exports = { commands, handler };
