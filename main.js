

// 1-masala
// Array.prototype.print = function () {
//     for (let i = 0; i < this.length; i++) {
//         console.log(this[i]);
//     }
// };

// let arr = [1, 2, 3];
// arr.print();



// 2-masala
// String.prototype.reverse = function () {
//     let res = "";

//     for (let i = this.length - 1; i >= 0; i--) {
//         res += this[i];
//     }

//     return res;
// };

// console.log("salom".reverse()); 



// 3-masala
// function User(name, age) {
//     this.name = name;
//     this.age = age;
// }

// User.prototype.sayHi = function () {
//     console.log("Salom, mening ismim " + this.name);
// };

// let u1 = new User("Muxlisa", 20);
// u1.sayHi();


// 4-masala
// function User(name, age) {
//     this.name = name;
//     this.age = age;
// }

// User.prototype.sayHi = function () {
//     console.log("Salom, mening ismim " + this.name);
// };

// let u2 = new User("muxlisa", 25);
// let u3 = new User("durdona", 30);

// u2.sayHi();
// u3.sayHi();





// 5-masala
// Array.prototype.myConcat = function (arr) {
//     let res = [];

//     for (let i = 0; i < this.length; i++) {
//         res.push(this[i]);
//     }

//     for (let i = 0; i < arr.length; i++) {
//         res.push(arr[i]);
//     }

//     return res;
// };

// console.log([1,2].myConcat([3,4]));



// 6-masala
// Object.prototype.Keys = function () {
//     let res = [];

//     for (let key in this) {
//         if (this.hasOwnProperty(key)) {
//             res.push(key);
//         }
//     }

//     return res;
// };

// let obj = { a: 1, b: 2, c: 3 };
// console.log(obj.Keys());

// 7-masala
// let obj = {
//     name: "Muxlisa",
//     age: 20
// };

// Object.prototype.sayHello = function () {
//     console.log("Salom, mening ismim " + this.name);
// };

// obj.sayHello(); 

// delete Object.prototype.sayHello;





// 8-masala
// String.prototype.countVowel = function () {
//     let count = 0;
//     let vowel = "aeiou";

//     for (let i = 0; i < this.length; i++) {
//         if (vowel.includes(this[i].toLowerCase())) {
//             count++;
//         }
//     }

//     return count;
// };

// console.log("Salom Dunyo".countVowel());


// 9-masala
// Array.prototype.maxValue = function () {
//     let max = this[0];

//     for (let i = 1; i < this.length; i++) {
//         if (this[i] > max) {
//             max = this[i];
//         }
//     }

//     return max;
// };

// console.log([3, 5, 2, 9].maxValue());


// 10-masala
// Object.prototype.Values = function () {
//     let res = [];

//     for (let key in this) {
//         if (this.hasOwnProperty(key)) {
//             res.push(this[key]);
//         }
//     }

//     return res;
// };

// console.log({x:10, y:20}.Values());
