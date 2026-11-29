const express = require("express");
const app = express();

app.use(express.static("public"));

app.get("/api/status", (req, res) => {
  res.json({
    name: "RORO HOST",
    status: "online"
  });
});

app.listen(3000, "0.0.0.0", () => {
  console.log("RORO HOST is running!");
});
