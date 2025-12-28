console.log("🔥 ACTIVE SERVER FILE");

const express = require("express");
const multer = require("multer");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
const upload = multer({ dest: "uploads/" });

// Gemini setup
const genAI = new GoogleGenerativeAI("AIzaSyAFFNAZ3TF8JR2z5ij2HZx2rOwqZoyS6gY");
const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

// TEST ROUTES
app.get("/", (req, res) => {
  res.send("ROOT OK");
});

app.get("/test", (req, res) => {
  res.send("TEST OK");
});

// IMAGE + FAKE CNN + GEMINI
app.post("/predict", upload.single("image"), async (req, res) => {
  // FAKE CNN OUTPUT
  const prediction = {
    disease: "Tomato Leaf Blight",
    confidence: 0.94
  };

  // Ask Gemini for cure
  const prompt = `
  Give simple cure steps for ${prediction.disease}.
  Include:
  - Organic treatment
  - Chemical treatment
  - Prevention
  Use very simple language.
  `;

  const result = await model.generateContent(prompt);
  const cure = result.response.text();

  res.json({
    prediction,
    cure
  });
});

app.listen(3001, () => {
  console.log("Server listening on port 3001");
});
