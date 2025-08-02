const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

const storeFilePath = path.join(__dirname, "quizResults.json");

if (!fs.existsSync(storeFilePath)) {
  fs.writeFileSync(storeFilePath, JSON.stringify([]));
}

app.post("/submit", (req, res) => {
  const { username, score, difficulty } = req.body;
  if (!username || score === undefined || !difficulty) {
    return res.status(400).json({ message: "Invalid data" });
  }

  const data = JSON.parse(fs.readFileSync(storeFilePath));
  data.push({ username, score, difficulty, submittedAt: new Date() });
  fs.writeFileSync(storeFilePath, JSON.stringify(data, null, 2));

  res.json({ message: "Score submitted successfully" });
});

app.get("/results", (req, res) => {
  const data = JSON.parse(fs.readFileSync(storeFilePath));
  res.json(data);
});

app.listen(PORT, () => {
  console.log(`Monad Mega Quiz backend is running on port ${PORT}`);
});
