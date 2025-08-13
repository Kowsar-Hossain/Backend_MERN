const mongoose = require('mongoose');

main().
    then((res) => {
    console.log("Connection successfull");
})
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/test');

}

const userSchema = new mongoose.Schema({
    name : String,
    email : String,
    age : Number
});

const User = mongoose.model("User", userSchema);
//const Employee = mongoose.model("Employee", userSchema);

User.findOneAndDelete({name : 'Peter'})
    .then((res) => {
        console.log(res);
    }).catch((err) => {
        console.log(err);
    })

// User.findOneAndUpdate({name : 'Bruce'}, {age: 50})
//     .then((res) => {
//         console.log(res);
//     }).catch((err) => {
//         console.log(err);
//     })

// User.updateOne({name : 'Bruce'}, {age: 30})
//     .then((res) => {
//         console.log(res);
//     }).catch((err) => {
//         console.log(err);
//     })

// User.findById('689cc9696ed8649c4f11af80')
//     .then((res) => {
//         console.log(res);
//     }).catch((err) => {
//         console.log(err);
//     })

// User.insertMany([
//     {name : "Tony", email:"abc@gmail.com", age:21},
//     {name : "Peter", email:"xyz@gmail.com", age:27},
//     {name : "Bruce", email:"mno@gmail.com", age:27},
// ]).then((res) => {
//     console.log(res);
// })

// const user2 = new User({
//     name : "Hossain",
//     email : "hossain@gmail.com",
//     age : 25
// });

// user2.save()
//     .then((res) => {
//         console.log(res);
//     })
//     .catch((err) => {
//         console.log(err);
//     });