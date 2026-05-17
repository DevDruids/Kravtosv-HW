// 1. Лічильник назад

// const counter = createDownCounter(3);
// counter(); 
// counter(); 
// counter(); 
// counter(); 
// counter(); 

function createDownCounter(number){
  return function(){
    if (number === 0){
      return 0;
    } else {
      number = number - 1; 
      return number;
    }
  }
}

const counter = createDownCounter(5);

// console.log(counter())
// console.log(counter())
// console.log(counter())
// console.log(counter())
// console.log(counter())
// console.log(counter())



// 2. Запам’ятати останнє значення


// const remember = createMemory();
// remember(5);
// remember(10);
// remember();

function createMemory(number){
  let lastValue = number

  return function(newValue){
    if(newValue !== undefined){
      lastValue = newValue;
    }

    return lastValue;
  }
}

const memory = createMemory(10);

// console.log(memory(5));
// console.log(memory(10));
// console.log(memory(7));
// console.log(memory(2));
// console.log(memory());
// console.log(memory(67));
// console.log(memory(5));
// console.log(memory());


// 3. const toggle = createToggle();
// toggle(); 
// toggle(); 
// toggle(); 

function createToggle(){
  let btn = false;
  return function(){
    btn = !btn;
    return btn
  }
}

const toggle = createToggle()

// console.log(toggle())
// console.log(toggle())
// console.log(toggle())
// console.log(toggle())


// 4. const fn = limitCalls(3);
// fn();
// fn();
// fn();
// fn();

function limitCalls(number){
  return function(){
    if(number === 0){
      console.log('limit reached');
    }else{
      number -= 1;
      console.log('ok')
    }
  }
}

// const fn = limitCalls(3);
// fn();
// fn();
// fn();
// fn();


// 5. Генератор ID :-)
// const nextId = createIdGenerator();
// nextId();
// nextId();
// nextId();

function createIdGenerator(){
  let id = 0;
  return function(){
    id += 1;
    console.log(id);
  }
}

const nextId = createIdGenerator();
nextId();
nextId();
nextId();
nextId();
