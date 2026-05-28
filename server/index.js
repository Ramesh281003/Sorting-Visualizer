const express = require("express");
const path = require("path");

const app = express();

// serve static files from project root
app.use(express.static(path.join(__dirname, "..")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "index.html"));
});

app.listen(1337, () => {
  console.log("Server running on http://localhost:1337");
});