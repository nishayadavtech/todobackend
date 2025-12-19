const express = require("express");
const cors = require("cors");

const routes = require("./Route/Routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/", routes);

app.get("/", (req, res) => {
  res.send("To-Do Backend Running ");
});

app.listen(5500, () => {
  console.log("Server running on port 5500");
});
