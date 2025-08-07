const fs = require("fs");
module.exports.config = {
	name: "night",
    version: "1.0.1",
	hasPermssion: 0,
	credits: "𝐏𝐫𝐢𝐲𝐚𝐧𝐬𝐡 𝐑𝐚𝐣𝐩𝐮𝐭", 
	description: "hihihihi",
	commandCategory: "no prefix",
	usages: "night",
    cooldowns: 5, 
};

module.exports.handleEvent = function({ api, event, client, __GLOBAL }) {
	var { threadID, messageID } = event;
	if (event.body.indexOf("Good night")==0 || event.body.indexOf("good night")==0 || event.body.indexOf("Gud night")==0 || event.body.indexOf("Gud nini")==0) {
		var msg = {
				body: " ╔═══ 🌙 GOOD NIGHT EVERYONE 🌙 ════╗  

✨ रात की चुप्पी में छुपी हो दुआएं 
सपनों में हो सुकून भरी हवाएं।  
सो जाइए मुस्कुरा कर  
कल फिर नई रौशनी लाएं 🌌💫

🙏 भगवान का नाम लें और चैन से सोएं:  
🚩 जय श्री राम | 🕉️ हर हर महादेव  
🌸 राधे राधे | 🐚 जय श्री कृष्ण  
🌼 जय माता दी

 
✍️ With Love: *NK EDITOR

╚═══════════════════════╝ ",
				attachment: fs.createReadStream(__dirname + `/cache/night.jpg`)
			}
			api.sendMessage(msg, threadID, messageID);
    api.setMessageReaction("😴", event.messageID, (err) => {}, true)
		}
	}
	module.exports.run = function({ api, event, client, __GLOBAL }) {

  }
