const express = require("express");
const app = express();

app.use("/", (req, res) => {
  res.send("working correctly");
});

app.use("/test", (req, res) => {
  res.send("working correctly");
});

app.use("/build", (req, res) => {
  res.send("working correctly");
});

app.listen(3000, () => {
  console.log("server is running on port 3000");
});
