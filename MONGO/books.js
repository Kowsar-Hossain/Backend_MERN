const mongoose = require('mongoose');

main().
    then((res) => {
    console.log("Connection successfull");
})
    .catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/amazon');

}

const bookSchema = new mongoose.Schema({
    title:{
        type: String,
        required : true,
    },
    author: {
        type: String,
        maxLength: 20,
    },
    price: {
        type: Number,
        min: 1,
    },
    catagory: {
        type: String,
        enum : ["fiction", "non-fiction"],
    }
})

const Book = mongoose.model("Book", bookSchema);

let book3 = new Book({
    title: "Girls Life",
    author: "Zony",
    price: 1000,
    catagory:"fiction",
});


// let book4 = new Book({
//     title: "19741",
//     author: "Mujib",
//     price: 100
// });

book3.save()
    .then((res) => {
        console.log(res);
    }).catch((err) => {
        console.log(err);
    });