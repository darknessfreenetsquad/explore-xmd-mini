// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mangachapter"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
      const input = text.trim();
      if (!input) {
        return replygcxlicon('❌ Please provide a manga title and chapter, e.g., One Piece chapter 1120.');
      }
    
      const match = input.match(/(.+?)\s+chapter\s+(\d+)/i);
      if (!match) {
        return replygcxlicon('❌ Invalid format. Use: <title> chapter <number>');
      }
      await XliconStickWait();
      await replygcxlicon('PLEASE WAIT 30SEC');
      const mangaTitle = match[1].trim();
      const chapterNumber = match[2];
      const baseUrl = 'https://api.mangadex.org';
    
      try {
        // Search for manga
        const searchResponse = await axios.get(`${baseUrl}/manga`, {
          params: { title: mangaTitle, limit: 1, availableTranslatedLanguage: ['en'] },
        });
    
        if (searchResponse.data.data.length === 0) {
          return replygcxlicon(`❌ No manga found with the title "${mangaTitle}".`);
        }
    
        const mangaId = searchResponse.data.data[0].id;
    
        // Get the chapter
        const chapterResponse = await axios.get(`${baseUrl}/chapter`, {
          params: { manga: mangaId, chapter: chapterNumber, translatedLanguage: ['en'] },
        });
    
        if (chapterResponse.data.data.length === 0) {
          return replygcxlicon(`❌ No chapter ${chapterNumber} found for "${mangaTitle}".`);
        }
    
        const chapterId = chapterResponse.data.data[0].id;
        const serverResponse = await axios.get(`${baseUrl}/at-home/server/${chapterId}`);
        const { baseUrl: chapterBaseUrl, chapter } = serverResponse.data;
    
        const imageUrls = chapter.data.map(
          (fileName) => `${chapterBaseUrl}/data/${chapter.hash}/${fileName}`
        );
    
        if (imageUrls.length === 0) {
          return replygcxlicon(`❌ No images found for chapter ${chapterNumber} of "${mangaTitle}".`);
        }
    
        const pdfPath = `/tmp/manga_${mangaTitle}_chapter_${chapterNumber}.pdf`;
        const pdfDoc = new PDFDocument();
        const writeStream = fs.createWriteStream(pdfPath);
    
        pdfDoc.pipe(writeStream);
    
        for (const imgUrl of imageUrls) {
          const imageBuffer = (await axios.get(imgUrl, { responseType: 'arraybuffer' })).data;
          pdfDoc.addPage().image(imageBuffer, { fit: [500, 700], align: 'center', valign: 'center' });
        }
    
        pdfDoc.end();
    
        writeStream.on('finish', async () => {
          await XliconBotInc.sendMessage(m.chat, {
            document: { url: pdfPath },
            fileName: `Manga_${mangaTitle}_Chapter_${chapterNumber}.pdf`,
            mimetype: 'application/pdf',
          }, { quoted: m });
    
          fs.unlinkSync(pdfPath);
        });
      } catch (error) {
        console.error('Error fetching manga chapter:', error.message);
        return replygcxlicon('❌ An error occurred while fetching the chapter. Please try again later.');
      }
    }
    
  }
}

module.exports = { commands, handler };
