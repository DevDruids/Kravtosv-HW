// 1. Створити об’єкти animal і rabbit. Налаштувати прототип так, щоб rabbit.eats повертав true.

const animal = {
  eats: true,
}

const rabbit = {
  talk: function(){
    console.log('hello, i`m rabbit')
  }
}

rabbit.__proto__ = animal  

// console.log(rabbit.eats)
// rabbit.talk()


// 2. Створити ланцюжок:
// animal -> mammal -> dog
// Щоб dog мав доступ до:

//     eats
//     legs
//     bark()

const animal2 = {
  eats: true
}

const mamal = {
  legs: true
}

const dog = {
  bark: function(){
    console.log('Гав Гав Гав')
  }
}

mamal.__proto__ = animal2
dog.__proto__ = mamal

// console.log(dog.legs)
// console.log(dog.eats)
// dog.bark()


// 3. Пояснити результат:const user = {
// age: 20
// };

// const admin = {
// __proto__: user
// };

// console.log(admin.age);

const user = {
  age: 20
}

const admin = {
  __proto__: user
}

// console.log(admin.age)

// прототипом admin стає user і він бере з нього властивість age зі значенням 20



// 4. Пояснити результат:const user = {
// age: 20
// };

// const admin = {
// __proto__: user
// };

// admin.age = 50;

// console.log(admin.age);
// console.log(user.age);


const user2 = {
  age: 20
}

const admin2 = {
  __proto__: user
}

admin2.age = 50;

console.log(admin2.age);
console.log(user2.age);

// прототипом admin стає user і він бере з нього властивість age зі значенням 20
// потім ми змінюємо значення властивості age у адміна на 50 і воно не змінюється у user

// 5. Що виведе код і чому:const user = {
// name: 'Іван',

// show() {
// console.log(this.name);
// }
// };

// const admin = {
// __proto__: user,
// name: 'Admin'
// };

// admin.show();

// Виведе Admin, бо у адміна є властивість name, тому при __proto__: user, він візьме функцію show, і вона буде викликатися у контексті admin

// 6. Створити конструктор:function User(name)
// Через User.prototype додати метод:sayHi()

function User(name){
  this.name = name;
}

User.prototype.sayHi = function(){
  console.log(`Hello, ${this.name}`)
}

let admin3 = new User('Ivan')

admin3.sayHi()


// 7. Створити два об’єкти через new User().
// Перевірити:user1.sayHi === user2.sayHi
// Пояснити результат.


function User2(name){
  this.name = name
}

User2.prototype.sayHi = function(){
  console.log(`Hello, ${this.name}`)
}

let user3 = new User2('user1')
let user4 = new User2('user2')

console.log(user3.sayHi === user4.sayHi)

// через те що у них один прототип, та одне й те саме посилання на одну й ту ж функцію


// 8. Перевірити:user.constructor === User

console.log(user.constructor === User) // false



// 9. Перевірити та пояснити:const arr = [1, 2, 3];

//console.log(arr.__proto__ === Array.prototype);

const arr = [1, 2, 3];
console.log(arr.__proto__ === Array.prototype);

// У них один прототип Array


//10. Перевірити:const arr = [];

//console.log(arr.push === Array.prototype.push);

const arr2 = []
console.log(arr2.push === Array.prototype.push);

// вони все повертає функцію push


// 11. Реалізувати власний метод:arr.last()
// Приклад:[1,2,3].last() // 3

const arr3 = [1, 2, 10]

Array.prototype.last = function(){
  console.log(this.at(-1))
}

arr3.last()





// const user1 = { 
//   name: 'Ivan',
//   greet: function(){
//     console.log(`Привіт, мене звати ${this.name}`)
//   }
// }

// const user2 = {
//   name: "Artem"
// }

// user1.greet.call(user2)

// function callPolly(user1, func, user2){
//   if(typeof user1 !== 'object' || typeof func !== 'function'){
//     throw new Error('It`s not a necessary object!')
//   }else{
//     let func = user2.func
//     user1.func()
//     return undefined
//   }
// }