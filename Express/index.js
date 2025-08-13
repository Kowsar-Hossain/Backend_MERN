const express = require('express');
const app = express();

let port = 8080;

app.listen(port, ()=> {
    console.log(`Server is running on port ${port}`);
});

app.get("/root",(req,res)=>{
    res.send("Root Path");
});

app.get("/apple",(req,res)=>{
    res.send("Apple Path");
});

app.get("*",(req,res)=>{
    res.send("Page Not Found");
})

app.post("/",(req,res)=>{
    app.send("post Path");
});

app.get("/:username/:id",(req, res) => {
    console.log(req.params);
    res.send("Hello, I am root");
});
// app.use((req,res) => {
//     //console.log(req);
//     console.log("Request is received");
//     res.send({
//         name: 'Apple',
//         color: 'green'
//     });
// });