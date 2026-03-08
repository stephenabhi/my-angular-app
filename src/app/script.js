console.log("MedTech AI Chatbot Ready");

function sendMessage() {

const input = document.getElementById("userInput");
const chatbox = document.getElementById("chatbox");

const message = input.value.trim();

if(!message) return;


// USER MESSAGE

const userMsg = document.createElement("div");
userMsg.textContent = "You: " + message;
userMsg.className = "user-message";
chatbox.appendChild(userMsg);

input.value = "";

chatbox.scrollTop = chatbox.scrollHeight;


// BOT REPLY

getBotReply(message);

}



async function getBotReply(message) {

const chatbox = document.getElementById("chatbox");

try {

const response = await fetch("http://localhost:3000/chat", {

method: "POST",

headers: {
"Content-Type": "application/json"
},

body: JSON.stringify({
message: message
})

});

const data = await response.json();

const botMsg = document.createElement("div");

botMsg.textContent = "MedAI: " + data.reply;

botMsg.className = "bot-message";

chatbox.appendChild(botMsg);

chatbox.scrollTop = chatbox.scrollHeight;

}

catch(error) {

const botMsg = document.createElement("div");

botMsg.textContent = "MedAI: Sorry, server error.";

botMsg.className = "bot-message";

chatbox.appendChild(botMsg);

}

}
