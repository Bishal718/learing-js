//arrays 
let myArr = [0,1,2,3,4,5,6, true, "hello world"];
// console.log(myArr[5]);
// const myHeros = new Array(1,2,5);
// array methods
// myHeros.push("thor");
// console.log(myHeros);
// myHeros.pop();
// console.log(myHeros);
// myArr.unshift(7);// adding something in the first index of that array 
// console.log(myArr);
// myArr.shift(7);// poping the first element of that array
// console.log(myArr.includes(7));// we are questioning here 
// const newArr = myArr.join();
// console.log(newArr);
// console.log(typeof newArr);

//slice , splice
// console.log( "A " , myArr);
const myn1 = myArr.slice(1,3);// main array is not changed 
console.log(myArr);
console.log(myn1);
// console.log( "B " , myn1);
const myn2 = myArr.splice(1,3);// main array element are discared asper index 
console.log(myArr);
console.log(myn2);
// console.log( "c " , myn1);
// slice -> original array remain same nothing change in data or the length
// splice -> original array reduced in in length and the origianl array is manupulated . 
