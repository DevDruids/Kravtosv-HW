// 1. 

// for (var i = 1; i <= 3; i++) {
//     setTimeout(() => console.log(i), 0);
// }

// for (let i = 1; i <= 3; i++) {
//     setTimeout(() => console.log(i), 0);
// }
// Чому різні результати?

// Різні області видимості у var та let


// 2. const add = createAdder();
// add(5); // 5
// add(3); // 8
// add(2); // 10

function createAdder(){
  let sum = 0

  return function(number){
    return sum += number;
  }
}

const n = createAdder();

// console.log(n(5))
// console.log(n(4))
// console.log(n(2))
// console.log(n(10))


// 3. const inRange = createRange(10, 20);
// inRange(15); // true
// inRange(25); // false

function createRange(start, end){

  return function(searchableElement){
    if(start <= searchableElement && end >= searchableElement){
      return true
    }else{
      return false
    }
  }
}

const inRange = createRange(10, 20)

// console.log(inRange(15))
// console.log(inRange(2))
// console.log(inRange(9))
// console.log(inRange(20))
// console.log(inRange(35))



// const bank = createBank(100);

// bank.deposit(50);
// bank.withdraw(30);
// bank.getBalance();

function createBank(bill){
  return {
    deposit(number){
      bill += number;
    },
    withdraw(number){
      if(number > bill){
        console.log("out of the balance")
      }else{
        bill -= number
      }
    },
    getBalance(){
      console.log(bill)
    }
  }
}

const bank = createBank(100);

bank.deposit(50)
bank.withdraw(151)
bank.getBalance();