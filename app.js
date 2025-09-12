const express = require("express");
const path = require("path")
const app = express();
const PORT = 3002;


/////////////////// Middleware /////////////////////////
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

///////////////////   View engine /////////////////////

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
