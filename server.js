const express = require("express");
const path = require("path");

const processRoute = require("./routes/process");

const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use("/process", processRoute);

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
