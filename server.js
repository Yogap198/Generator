const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public")); // jika file HTML/CSS/JS disimpan di folder "public"

const OPENAI_API_KEY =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

app.post("/generate", async (req, res) => {
  const { prompt } = req.body;

  try {
    const response = await fetch("https://api.openai.com/v1/images/generations", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "dall-e-3",
        prompt: prompt,
        n: 1,
        size: "1024x1024",
      }),
    });

    const data = await response.json();
    const image_url = data.data[0].url;
    res.json({ image_url });
  } catch (error) {
    console.error("Error generating image:", error);
    res.status(500).json({ error: "Gagal generate gambar" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});