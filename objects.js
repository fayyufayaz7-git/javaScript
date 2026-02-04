// 1. Create a student object with nested address

// let student = {
// name : "Fayaz",
// age : 27,
// height : 167,
// mobileno : 7032877501,
// adress : {
//     village : "Simhadripuram",
//     district : "Kadapa",
//     state : "Andhra Pradesh",
//     pincode : 516454,
//     country : "India",
// }
// }

// console.log(student.adress);
// console.log(student.name);
// console.log(student?.weight);

// 2. safely access misisng property using ?.

// console.log(student?.weight);  // optional chaining - keeping "?" for unknown key

// 3. Looop through object and priont all keys & values

// let student = {
// name : "Fayaz",
// age : 27,
// height : 167,
// mobileno : 7032877501,
// adress : {
//     village : "Simhadripuram",
//     district : "Kadapa",
//     state : "Andhra Pradesh",
//     pincode : 516454,
//     country : "India",
// }
// }

// for (let key in student){
// console.log(key);
// }

// for (let key in student){
//     console.log(student[key]);
// }

// 4. Copy an object and change a property , also add a new property

// let employee = {
//     name : "Fayaz",
//     age : 27,
//     sector : "It",
// };
// console.log(employee);

// employee.email = "fayyufayaz7@gmail.com";
// console.log(employee.email);
// employee.age = 25;
// console.log(employee);

// 5. Decide weather to use array or object for:

// list of marks

// let marks = [90, 95, 88, 89, 94, 85];

// console.log(marks);

// user profile

// let userProfile = {
// name : "Fayaz",
// age : 27,
// height : 167,
// mobileno : 7032877501,
// email : "fayyufayaz7@gmail.com",
// };

// console.log(userProfile);

// shopping cart items

// let cartItems = [
//         id = 1, product = "Perfume", price = 240, quantity = 2

// ];

// console.log(cartItems);

// 9. try use this method

// let employee = {
//     name : "Fayaz",
//     sayWelcome () {
//         console.log("Welcome " + this.name);
//         console.log("Have a nice day " + this.name);
//     }
// };

// employee.sayWelcome();

// 6. Create an object named as compnay with nested departments with name descripiton and id of each department

// let company = {
//     name: "AFSMV",
//     location: "Hyderabad",
//     departments:{
//         hr: {
//             id : 1,
//             name : "Human Resources",
//             description : "Hiring and other support"
//         },
//         test: {
//             id : 2,
//             name : "Testing team",
//             description : "Testing the code",

//         },
//     },
// };

// console.log(company);

//Loop and print the details

// for (let key in company.departments) {
//     let dept = company.departments[key];

//     console.log("Department id:", dept.id);
//     console.log("Department name:",  dept.name);
//     console.log("Description:",  dept.description);
// }

// use Optional Chaining in at least one place

// console.log(company?.departments?.finance);

// 8. Create a object fro a movie, a product, for a user profile

// let movie = {
//     name: "RRR",
//     hero: "NTR & Ram Charan",
//     director: "SS Rajamouli",
//     musicDirector: "MM Keeravani",
//     talk: "Blockbuster",
// };

// console.log(movie.hero);

// let product = {
//     item: "Watch",
//     brand: "Rolex",
//     price: 26000,
// };

// console.log(product);

// let userProfile = {
//     userName: "Fayaz",
//     company: "AFSMV",
//     sector: "IT",
//     userId: 54406,
//     email: "fayyufayaz7@gmail.com",
//     phoneno: 7032877501,
// };

// console.log(userProfile);

// 7. Create an object book with title, author, rating Update the rating of the book Add a function describe() that needs to log the "Book by an author named as [author name]"

// let book = {
//   title: "Rich Dad & Poor Dad",
//   author: "Robert T Kiyosaki",
//   rating: 8.7,
// };

// console.log(book);

// Update rating

// book.rating = 9.5;
// console.log(book);

// --------class---------

// let a = 10;
// let b = a;

// b=100;
// console.log(a)
// console.log(b)

// let user1 = {
//     name: "Fayaz"
// };
// let user2 = user1;
// user2.name = "Aliya";

// console.log(user1.name);
// console.log(user2.name);

// let user1 = {
//     name: "Fayaz"
// };

// let user2 = Object.assign({},user1);
// user2.name = "Aliya";

// console.log(user1.name);
// console.log(user2.name);

// let user1 = {
//   name:"Murari"
// }

// let user2 = Object.assign({}, user1)
// user2.name= "Mahesh"
// console.log(user1.name)
// console.log(user2.name)

// 1. Create an object and copy it using spread

// let user1 = {
//   name:"Fayaz",
//   qualification: "B.tech",
//   percentage: 74
// };

// let user2 = {...user1}
// user2.name= "Aliya";

// console.log(user2);

// 2. Modify copied object and verify original doesn't change

// let user1 = {
//   name:"Fayaz",
//   qualification: "B.tech",
//   percentage: 74
// };

// let user2 = {...user1}
// user2.name = "Aliya";
// user2.percentage = 70;

// console.log(user2);
// console.log(user1);

// 3.Create an array and copy it using spread

// let arr1 = ["Apple", "Banana", "Carrot"];
// let arr2 = [...arr1];
// arr2.push("Desert");

// console.log(arr1);
// console.log(arr2);

// 4. Create a nested object and observe copy behaviour

// let user1 = {
//   name: "Fayaz",
//   mobileno: 7032877501,
//   email: "fayyufayaz7@gmail.com",
//   address: {
//     district: "Kadapa",
//     state: "Andhra Pradesh",
//   },
// };

// let user2 = user1;
// user2.name = "Aliya";
// user2.address.district = "YSR District";

// let user3 = {...user1};
// user3.name = "Affu";
// user3.address.district = "Cuddapah";

// console.log(user1);
// console.log(user2);
// console.log(user3);
// console.log(user1);
