const router = require("express").Router();
const axios = require("axios");

router.post("/", async (req, res) => {
  try {
    const { message, user } = req.body;

    const prompt = `
You are a professional fitness coach.

User Goal: ${user?.goal}
Weight: ${user?.weight}
Height: ${user?.height}

Question: ${message}

Give a short, practical answer.
`;

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "You are a fitness expert." },
          { role: "user", content: prompt }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const reply = response.data.choices[0].message.content;

    res.json({ reply });

  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json(err.response?.data || err.message);
  }
});

module.exports = router;