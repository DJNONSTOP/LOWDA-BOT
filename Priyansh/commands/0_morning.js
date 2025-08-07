const fs = require("fs");
module.exports.config = {
  name: "Morning",
    version: "1.1.1",
  hasPermssion: 0,
  credits: "𝑱𝑼𝑳𝑴𝑰 𝑱𝑨𝑨𝑻", 
  description: "Just Respond",
  commandCategory: "no prefix",
    cooldowns: 5, 
};

module.exports.handleEvent = function({ api, event, client, __GLOBAL }) {
  var { threadID, messageID } = event;
  let react = event.body.toLowerCase();
  if(react.includes("Gm") ||
     react.includes("GOOD morning ") || react.includes("गुड मॉर्निंग") || react.includes("gm") ||
react.includes("Good morning ") ||
react.includes("Good morning  all")) {
    var msg = {
        body: `【╔═══════════════════════╗  
     🌅🌄 GOOD MORNING EVERYONE 🌄🌅  
╚═════════════════════════════════════╝  

हर सुबह एक नई किरण लाती है,  
नई ऊर्जा, नई उम्मीदें जगाती है ☀️  
मुस्कुराओ, आगे बढ़ो –  
क्योंकि ज़िंदगी का हर पल खास है 💫❤️  

╔════ 🔱 भगवान के पवित्र नाम 🔱 ════╗  
🚩 जय श्री राम  
🕉️ हर हर महादेव  
🌸 राधे राधे  
🐚 जय श्री कृष्ण  
🌼 जय माता दी  
╚═══════════════════════════╝  

💌 Have a beautiful day ahead!  
📝 Created by: **NK EDITOR**  
 】`,
      }
      api.sendMessage(msg, threadID, messageID);
    api.setMessageReaction("🧡", event.messageID, (err) => {}, true)
    }
  }
  module.exports.run = function({ api, event, client, __GLOBAL }) {

  }
