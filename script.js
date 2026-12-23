
const divide = (arr, n) => {
    let result = [];
    let current = [];
    let sum = 0;

    for (let num of arr) {
        if (current.length > 0 && sum + num > n) {
            result.push(current);
            current = [];
            sum = 0;
        }

        current.push(num);
        sum += num;
    }

    if (current.length > 0) {
        result.push(current);
    }

    return result;
};
