import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})

export class App {

  userInput: string = "";

  messages: { text: string; type: string }[] = [
    {
      text: "MedAI: Hello! I am your AI health assistant. How can I help you today?",
      type: "bot"
    }
  ];

  async sendMessage() {

  if (!this.userInput.trim()) return;

  const userMessage = this.userInput;

  // Show user message
  this.messages = [
    ...this.messages,
    { text: "You: " + userMessage, type: "user" }
  ];

  this.userInput = "";

  try {

    const response = await fetch("http://localhost:3000/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: userMessage
      })
    });

    const data = await response.json();

    console.log("Server reply:", data);

    // Show bot message
    this.messages = [
      ...this.messages,
      { text: "MedAI: " + data.reply, type: "bot" }
    ];

    this.scrollChat();

  } catch (error) {

    console.error(error);

    this.messages = [
      ...this.messages,
      { text: "MedAI: Server error", type: "bot" }
    ];

  }

}


  scrollChat() {

    setTimeout(() => {

      const chat = document.getElementById("chatbox");

      if (chat) {
        chat.scrollTop = chat.scrollHeight;
      }

    }, 100);

  }

}
