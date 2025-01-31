// let n=5

// for(let i=0; i<n; i++){
//     console.log("Hello world!",i);
// } 

//console.log(process.argv);

// let args = process.argv;

// for(let i=0; i<args.length; i++){
//     console.log("Hello to", args[i]);
// }

// let value = require("./math");
// console.log(value.sum(2,3));

// let result = require("./Fruits");
// console.log(result);

import {sum, pi} from "./math.js";
import { generate } from "random-words";

// console.log(sum(1,3));
// console.log(pi);

console.log(generate());