// 1. const square = memorize(n => n * n);

// square(2); рахує 
// square(2); кеш
// square(2); кеш
// square(3); рахує
// square(3); кеш
// square(2); кеш

function memorize(fn) {
  let cookie = [];
  let cookieSquare = [];

  return function(n) {
    const index = cookie.indexOf(n);

    if (index !== -1) {
      console.log('кеш')
      return cookieSquare[index];
    } else {
      const result = fn(n);
      cookie.push(n);
      cookieSquare.push(result);
      console.log('рахує')
      return result;
    }
  }
}

const square = memorize(n => n ** 2);

// square(2);
// square(2);
// square(2);
// square(3);
// square(3);
// square(2);






// 2. const temp = createTempValue(5000);

// temp.set(5);
// temp.get();

// temp.get();

function createTempValue(delay) {
  let value = null;
  let timeoutId = null;

  return {
    set(newValue) {
      value = newValue;

      if (timeoutId) {
        clearTimeout(timeoutId);
      }

      timeoutId = setTimeout(() => {
        value = null;
        timeoutId = null;
      }, delay);
    },

    get() {
      return value;
    }
  };
}

const temp = createTempValue(5000);

temp.set(5);
console.log(temp.get());

setTimeout(() => {
  console.log(temp.get());
}, 5001);