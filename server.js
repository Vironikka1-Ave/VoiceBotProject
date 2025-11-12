const express = require("express");
const fetch = require("node-fetch");
require("dotenv").config();

const app = express();

app.get("/session", async (req, res) => {
  try {
    const response = await fetch("https://api.openai.com/v1/realtime/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-realtime-preview", // Realtime model
        voice: "verse" // Voice options: verse, alloy, sage
      }),
    });

    const data = await response.json();
    res.json(data);
  } catch (error) {
    console.error("Error creating session:", error);
    res.status(500).json({ error: "Failed to create session" });
  }
});

app.listen(3000, () => console.log("✅ Server running on http://localhost:3000"));