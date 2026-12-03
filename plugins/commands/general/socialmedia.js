// Generated from plugins/explore-command-handler.js; keep command logic here.

const commands = ["socialmedia","sosmed","update"];

async function handler(context) {
  // The context object preserves the original handler's command-local API.
  with (context) {
    {
        const slides = [
            [
                'https://upload.wikimedia.org/wikipedia/commons/e/ef/Youtube_logo.png', // Image URL
                '', // Title
                `🎥 *Subscribe to the Developer's YouTube Channel for Updates*`, // Body message
                botname, // Footer message
                '🔗 Visit', // Button display text
                'https://youtube.com/@s4salmanyt', // Command (URL in this case)
                'cta_url', // Button type
                'https://youtube.com/@s4salmanyt' // URL (used in image generation)
            ], 
            [
                'https://upload.wikimedia.org/wikipedia/commons/thumb/8/83/Telegram_2019_Logo.svg/1024px-Telegram_2019_Logo.svg.png', // Image URL
                '', // Title
                `📱 *Join the Developer's Telegram Channel for Updates*`, // Body message
                botname, // Footer message
                '🔗 Visit', // Button display text
                'https://t.me/ahmmitech', // Command (URL in this case)
                'cta_url', // Button type
                'https://t.me/ahmmitech' // URL (used in image generation)
            ], 
            [
                'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/GitHub_Invertocat_Logo.svg/360px-GitHub_Invertocat_Logo.svg.png', // Image URL
                '', // Title
                `🐱 *Follow the Developer on GitHub*`, // Body message
                botname, // Footer message
                '🔗 Visit', // Button display text
                'https://github.com/salmanytofficial', // Command (URL in this case)
                'cta_url', // Button type
                'https://github.com/salmanytofficial' // URL (used in image generation)
            ], 
            [
                'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/Instagram_logo_2016.svg/264px-Instagram_logo_2016.svg.png', // Image URL
                '', // Title
                `📸 *Follow the Developer on Instagram*`, // Body message
                botname, // Footer message
                '🔗 Visit', // Button display text
                'https://www.instagram.com/ahmmikun', // Command (URL in this case)
                'cta_url', // Button type
                'https://www.instagram.com/ahmmikun' // URL (used in image generation)
            ], 
            [
                'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/WhatsApp.svg/1024px-WhatsApp.svg.png', // Image URL
                '', // Title
                `💬 *Contact the Developer on WhatsApp*`, // Body message
                botname, // Footer message
                '🔗 Visit', // Button display text
                'https://Wa.me/916909137213', // Command (URL in this case)
                'cta_url', // Button type
                'https://Wa.me/916909137213' // URL (used in image generation)
            ], 
        ];
    
        const sendSlide = async (jid, title, message, footer, slides) => {
            const cards = slides.map(async slide => {
                const [
                    image,
                    titMess,
                    boMessage,
                    fooMess,
                    textCommand,
                    command,
                    buttonType,
                    url,
                ] = slide;
                let buttonParamsJson = {};
                
                
                switch (buttonType) {
        //button messages of slides            
        // Case for a URL button - triggers a URL when clicked
        case "cta_url":
            buttonParamsJson = {
                display_text: textCommand,  // The text displayed on the button
                url: url,                   // The URL to open when clicked
                merchant_url: url,          // The merchant URL (used in commerce contexts)
            };
            break;
    
        // Case for a call button - triggers a call when clicked
        case "cta_call":
            buttonParamsJson = { 
                display_text: textCommand,  // The text displayed on the button
                id: command,                // The identifier for the call action
            };
            break;
    
        // Case for a copy button - copies text to the clipboard when clicked
        case "cta_copy":
            buttonParamsJson = {
                display_text: textCommand,  // The text displayed on the button
                id: "",                     // ID is not needed for a copy button
                copy_code: command,         // The text to be copied to the clipboard
            };
            break;
    
        // Cases for reminder-related buttons or address message buttons
        case "cta_reminder":
        case "cta_cancel_reminder":
        case "address_message":
            buttonParamsJson = {
                display_text: textCommand,  // The text displayed on the button
                id: command,                // The ID or action associated with the reminder/address
            };
            break;
    
        // Case for a location-sharing button - allows the user to share their location
        case "send_location":
            buttonParamsJson = {};  // No extra parameters are needed for location sharing
            break;
    
        // Case for a quick reply button - triggers a quick response when clicked
        case "quick_reply":
            buttonParamsJson = {
                display_text: textCommand,  // The text displayed on the button
                id: command,                // The ID of the quick reply action
            };
            break;
    
        // Default case - no action, can be used for unknown button types    
                    default:
                        break;
                }
                const buttonParamsJsonString = JSON.stringify(buttonParamsJson);
                return {
                    body: proto.Message.InteractiveMessage.Body.fromObject({
                        text: boMessage,
                    }),
                    footer: proto.Message.InteractiveMessage.Footer.fromObject({
                        text: fooMess,
                    }),
                    header: proto.Message.InteractiveMessage.Header.fromObject({
                        title: titMess,
                        hasMediaAttachment: true,
                        ...(await prepareWAMessageMedia(
                            { image: { url: image } },
                            { upload: XliconBotInc.waUploadToServer },
                        )),
                    }),
                    nativeFlowMessage:
                        proto.Message.InteractiveMessage.NativeFlowMessage.fromObject({
                            buttons: [
                                {
                                    name: buttonType,
                                    buttonParamsJson: buttonParamsJsonString,
                                },
                            ],
                        }),
                };
            });
            
            const msg = generateWAMessageFromContent(
                jid,
                {
                    viewOnceMessage: {
                        message: {
                            messageContextInfo: {
                                deviceListMetadata: {},
                                deviceListMetadataVersion: 2,
                            },
                            interactiveMessage: proto.Message.InteractiveMessage.fromObject({
                                body: proto.Message.InteractiveMessage.Body.fromObject({
                                    text: message,
                                }),
                                footer: proto.Message.InteractiveMessage.Footer.fromObject({
                                    text: footer,
                                }),
                                header: proto.Message.InteractiveMessage.Header.fromObject({
                                    title: title,
                                    subtitle: title,
                                    hasMediaAttachment: false,
                                }),
                                carouselMessage:
                                    proto.Message.InteractiveMessage.CarouselMessage.fromObject({
                                        cards: await Promise.all(cards),
                                    }),
                                contextInfo: {
                                    mentionedJid: [m.sender], 
                                    forwardingScore: 999,
                                    isForwarded: true,
                                    forwardedNewsletterMessageInfo: {
                                        newsletterJid: '120363232303807350@newsletter',
                                        newsletterName: ownername,
                                        serverMessageId: 143
                                    }
                                }
                            }),
                        },
                    },
                },
                { quoted: m},
            );
            await XliconBotInc.relayMessage(jid, msg.message, {
                messageId: msg.key.id,
            });
        };
    
        // Send the slide to the group or user
        await sendSlide(m.chat, 'Social Media Links', 'Check out the Developer’s social media for updates!', botname, slides);
    
        // Send the social media links in a formatted way
        await replygcxlicon(`
    Here are the Developer's Social Media Links for Updates:
    
    🎥 *Subscribe to the Developer's YouTube Channel for Updates*  
    🔗 Visit: https://youtube.com/@s4salmanyt
    
    📱 *Join the Developer's Telegram Channel for Updates*  
    🔗 Visit: https://t.me/ahmmitech
    
    🐱 *Follow the Developer on GitHub*  
    🔗 Visit: https://github.com/salmanytofficial
    
    📸 *Follow the Developer on Instagram*  
    🔗 Visit: https://www.instagram.com/ahmmikun
    
    💬 *Contact the Developer on WhatsApp*  
    🔗 Visit: https://Wa.me/916909137213
    
    For more updates, check out the links above!
    `);
    
        // Send a regular reply to confirm the action
        await replygcxlicon('Here are the social media links and updates for the Developer! 🌐✨');
    }
    
  }
}

module.exports = { commands, handler };
