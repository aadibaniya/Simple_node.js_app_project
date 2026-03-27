const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello from local Node app!");
});

app.listen(3000);
