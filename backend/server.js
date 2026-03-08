const express = require("express");
const cors = require("cors");
const fetch = require("node-fetch");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {

  const userMessage = req.body.message;

  console.log("User:", userMessage);

  try {

    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "llama3",
        prompt: userMessage,
        stream: false
      })
    });

    const data = await response.json();

    res.json({
      reply: data.response
    });

  } catch (error) {

    console.error("AI ERROR:", error);

    res.json({
      reply: "AI service error"
    });

  }

});

app.listen(3000, () => {
  console.log("Backend running on http://localhost:3000");
});
