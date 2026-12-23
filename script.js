const divide = (arr, n) => {
  const maxSum = Number(n);
  const result = [];
  let current = [];
  let sum = 0;

  for (let num of arr) {
    if (current.length > 0 && sum + num > maxSum) {
      result.push(current);
      current = [num];
      sum = num;
    } else {
      current.push(num);
      sum += num;
    }
  }

  if (current.length > 0) {
    result.push(current);
  }

  return result;
};

const n = prompt("Enter n: ");