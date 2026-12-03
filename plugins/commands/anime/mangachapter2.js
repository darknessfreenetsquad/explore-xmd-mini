// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["mangachapter2"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
                
      const input = text.trim();
      if (!input) {
        return replygcxlicon('❌ Please provide a manga title and chapter, e.g., One Piece chapter 1120.');
      }
      const apiUrl = 'https://api.mangadex.org'; 
      const match = input.match(/(.+?)\s+chapter\s+(\d+)/i);
      if (!match) {
        return replygcxlicon('❌ Invalid format. Use: <title> chapter <number>');
      }
    
      await XliconStickWait();
      await replygcxlicon('PLEASE WAIT 30SEC');
    
      const mangaTitle = match[1].trim();
      const chapterNumber = match[2];
    
      try {
        // Search for manga
        const mangaResults = await searchManga(mangaTitle, 1, 1);
        if (mangaResults.length === 0) {
          return replygcxlicon(`❌ No manga found with the title "${mangaTitle}".`);
        }
    
        const mangaId = mangaResults[0].id;
    
        // Get chapter
        const chapterResponse = await axios.get(`${apiUrl}/chapter`, {
          params: { manga: mangaId, chapter: chapterNumber, translatedLanguage: ['en'] },
        });
    
        if (!chapterResponse.data.data || chapterResponse.data.data.length === 0) {
          return replygcxlicon(`❌ No chapter ${chapterNumber} found for "${mangaTitle}".`);
        }
    
        const chapterId = chapterResponse.data.data[0].id;
    
        // Fetch chapter pages
        const pages = await fetchChapterPages(chapterId);
    
        if (pages.length === 0) {
          return replygcxlicon(`❌ No images found for chapter ${chapterNumber} of "${mangaTitle}".`);
        }
    
        // Create PDF
        const pdfPath = `/tmp/manga_${mangaTitle}_chapter_${chapterNumber}.pdf`;
        const pdfDoc = new PDFDocument();
        const writeStream = fs.createWriteStream(pdfPath);
    
        pdfDoc.pipe(writeStream);
    
        for (const page of pages) {
          const imageBuffer = (await axios.get(page.img, { responseType: 'arraybuffer' })).data;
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
