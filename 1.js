let array = [1, 2, 3, 4, 5];
function sumArray(nums) {
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum = sum + nums[i];
    }
    return sum;
}

console.log(sumArray(array));