const express = require("express");
const app = express();
const path = require("path");

let port = 8080;

//app.use(express.static("public"));
app.use(express.static(path.join(__dirname, "/public/js")));
app.use(express.static(path.join(__dirname, "/public/css")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "/views"));//Run from parent directory

app.get("/", (req, res) => {
    res.render("home"); 
});

app.get("/rolldice", (req, res) => {
    let diceval = Math.floor(Math.random() * 6 ) +1;
    res.render("rolldice", { diceval}); 
});

app.get("/ig/:username", (req, res) => {
    let {username} = req.params;
    const instraData = require("./data.json");
    const data = instraData[username];
    if(data){
        res.render("instra", {data});
    }
    else{
        res.render("error");
    }
});

app.get("/hello", (req, res) => {
    res.send("Hello");
});

app.listen(port, () => {
    console.log(`Listening On port ${port}`);
});
