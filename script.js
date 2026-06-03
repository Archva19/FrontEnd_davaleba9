// 1)დაწერე ფუქნცია რომელიც გაფილტრავს ლუწებზე და იპოვი მათ საშუალოს [1,2,3,4,5,6]

function evenAvg(arr) {
  let filteredArr = arr.filter((el) => el % 2 === 0);
  let sum = filteredArr.reduce((tot, curr) => tot + curr, 0);
  let average = sum / filteredArr.length;
  return average;
}

console.log(evenAvg([1, 2, 3, 4, 5, 6]));

// 2)დაწერე ფუნქცია, რომელიც დათვლის სიტყვების რაოდენობას წინადადებაში.
// let = "I love JavaScript"

function countWords(string) {
  let splittedStr = string.split(" ");
  return splittedStr.length;
}

console.log(countWords("I love JavaScript"));

// 3) დაწერე ფუნქიცა რომელიც დააბრუნებს true თუ რიცხვი მარტივია თუ არადა false.

function isPrime(num) {
  let divCount = 0;
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) divCount++;
  }
  return divCount === 2;
}

console.log(isPrime(5), isPrime(2), isPrime(10));

// 4) let words = ["dog", "elephant", "cat", "hippopotamus"] იპოვე ყველაზე გრძელი ისტყვა

function longestWord(arr) {
  let longestWord = arr[0];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i].length > longestWord.length) longestWord = arr[i];
  }
  return longestWord;
}

console.log(longestWord(["dog", "elephant", "cat", "hippopotamus"]));

// 5)let arr = [3, 5, 3, 2, 5, 5, 3, 5] დააბრუნე ისეთი რიცხვი რომელიც მეორდება უფრო მეტჯერ

function findCommon(arr) {
  let grouped = arr.reduce((tot, curr) => {
    if (tot[curr]) {
      tot[curr]++;
    } else {
      tot[curr] = 1;
    }
    return tot;
  }, {});

  let commonNum;
  let maxCount = 0;
  for (let num in grouped) {
    if (grouped[num] > maxCount) {
      maxCount = grouped[num];
      commonNum = num;
    }
  }

  return Number(commonNum);
}

console.log(findCommon([3, 5, 3, 2, 5, 5, 3, 5]));

// 6)let nums = [1, 2, 3, 4, 5, 6, 7, 8] დაწერე ფუქნცია რომელიც დაითვლის რამდენი ლუწი და რამდენი კენტი რიცხვია

function countEvenOdd(arr){
    let grouped = arr.reduce((tot, curr) => {
        if (curr % 2 === 0){
            tot.evenNumbers++;
        } else {
            tot.oddNumbers++;
        }
        return tot;
    },{oddNumbers: 0, evenNumbers: 0})
    return grouped;
}

console.log(countEvenOdd([1, 2, 3, 4, 5, 6, 7, 8]));


// 7)let nums = [10, 2, 33, 5, 7] დაწერე ფუქნცია როემლიც დააბრუენბს ყველაზე პატარა რიცხვს

function smallestNum(arr){
    let min = arr[0];
    for (let i = 0; i < arr.length; i++){
        if (arr[i] < min) min = arr[i];
    }
    return min;
}

console.log(smallestNum([10, 2, 33, 5, 7]));
