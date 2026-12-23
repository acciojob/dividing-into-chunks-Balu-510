const arr = [1, 2, 3, 4, 1, 0, 2, 2];

const divide = (arr, n) => {
  const maxSum = Number(n);
  const result = [];
  let currentChunk = [];
  let currentSum = 0;

  for (const num of arr) {
    if (currentChunk.length > 0 && currentSum + num > maxSum) {
      result.push(currentChunk);
      currentChunk = [num];
      currentSum = num;
    } else {
      currentChunk.push(num);
      currentSum += num;
    }
  }

  if (currentChunk.length > 0) {
    result.push(currentChunk);
  }

  return result;
};

const n = prompt("Enter n: ");
alert(JSON.stringify(divide(arr, n)));