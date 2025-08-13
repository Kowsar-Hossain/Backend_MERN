const { faker } = require('@faker-js/faker');
const mysql = require("mysql2");

// const connection = mysql.createConnection({
//     host : 'localhost',
//     user : 'root',
//     database: 'test',
//     password : '123456'
// })

let getRandomUser = () => {
  return {
    Id: faker.string.uuid(),
    username: faker.internet.username(), // before version 9.1.0, use userName()
    email: faker.internet.email(),
    password: faker.internet.password(),
  };
}

console.log(getRandomUser);


