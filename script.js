// Problem - 1
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log(reverseString("hello"));


// Problem - 2
function countVowels(str) {
  let vowels = "aeiou";
  let count = 0;
  str = str.toLowerCase();
  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log(countVowels("programming"));



// Problem - 3
function isPalindrome(str) {
  let reversed = str.split("").reverse().join("");
  return str === reversed;
}
console.log(isPalindrome("madam")); 
console.log(isPalindrome("hello")); 



// Problem - 4 
function findMaxNumber(arr) {
  return Math.max(...arr);
}
console.log(findMaxNumber([5, 1, 9, 3]));


// Problem - 5 
function removeDuplicates(arr) {
  return [...new Set(arr)];
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4])); 



// Problem - 6
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
console.log(sumArray([1, 2, 3, 4]));


// Problem - 7
function findEvenNumbers(arr) {
  let evenNumbers = [];

  for (let num of arr) {
    if (num % 2 === 0) {
      evenNumbers.push(num);
    }
  }
  return evenNumbers;
}
console.log(findEvenNumbers([1, 2, 3, 4, 5, 6])); 


// Problem - 8
function capitalizeWords(str) {
  return str.split(" ").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
}
console.log(capitalizeWords("hello world"));



// Problem - 9
function factorial(n) {
  let result = 1;

  for (let i = 1; i <= n; i++) {
    result *= i; 
  }
  return result;
}
console.log(factorial(5));



// Problem - 10
function pingPong() {
  for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("PingPong");
    } else if (i % 3 === 0) {
      console.log("Ping");
    } else if (i % 5 === 0) {
      console.log("Pong");
    } else {
      console.log(i);
    }
  }
}
pingPong();

