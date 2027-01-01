let score = "33abc"
console.log(typeof score)

let scoreNumber = Number(score)
console.log(typeof scoreNumber)
console.log(scoreNumber) // NaN - Not a Number, it doesn't print 33

console.log("\nNull conversion to number type:") // number

let tempearture = null
console.log(typeof tempearture) // object
let temperatureNumber = Number(tempearture)
console.log(temperatureNumber) // 0

console.log("\nUndefined conversion to number type:") // number

let undefinedValue = undefined
console.log(typeof undefinedValue) // undefined
let undefinedNumber = Number(undefinedValue)
console.log(undefinedNumber) // NaN

/* Boolean conversion to number type gives 1 for true and 0 for false
   Just the way we have number conversion we also have boolean conversion which changes 1 to true and 0 to false
   Similarly if we convert an empty string to boolean it gives false and if we convert a non-empty string to boolean it gives true
*/

// String conversion to number type also gives NaN if the string is not a valid number

// **************** Operations ****************

let number = 3
let negNumber = -number
console.log(negNumber) // -3

let str1 = "Hello"
let str2 = " World"
console.log(str1 + str2) // Hello World

console.log("1" + 2) // 12  
console.log(1 + "2") // 12
console.log("1" + 2 + 2) // 122
console.log(1 + 2 + "2") // 32

let a = 2
const b = a++
console.log(a, b) // 3, 2

let x = 5
const y = ++x
console.log(x, y) // 6, 6