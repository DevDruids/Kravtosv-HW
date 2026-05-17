// byLetter('Hello') 

function byLetter(word){
  if(word.length === 0) return;

  console.log(word[0])

  return byLetter(word.slice(1))
}



// sumDigits(1234) → 10

function sumDigits(sum = 0, digits){
  let arr = [...digits];

  if(arr.length === 0) return sum;

  let firstdigit = Number(arr.shift());
  let remainDigits = arr.join('');

  return sumDigits(sum + firstdigit, remainDigits)
}


// flatten([1, [2,3], 4]) → [1,2,3,4]

function flatten(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      result.push(...flatten(arr[i]));
    } else {
      result.push(arr[i]);
    }
  }

  return result;
}

// console.log(flatten([1, [2, [2, [5, 7]]], 4]))



// findMin([5,2,8,1]) → 1

function findMin(arr){
  if(arr.length === 0) return false;
  if(arr.length === 1) return arr[0];

  if(arr[0] < arr[1]){
    arr.splice(1, 1);
  }else{
    arr.shift()
  }

  return findMin(arr)
}


// countOccurrences([1,2,2,3,2], 2) → 3 

function countOccurrences(arr, number, occurence = 0){
  if(arr.length === 0) return occurence;

  const firstEl = arr.shift();

  if(firstEl === number){
    occurence += 1;
  }

  return countOccurrences(arr, number, occurence)
}

console.log(countOccurrences([1,2,2,3,2], 2))
