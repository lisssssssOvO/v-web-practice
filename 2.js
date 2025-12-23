let array = [1, 2, 7, 21, 5];
function sumArray(nums) {
    let max = nums[0];
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] > max) {
            max = nums[i];
        }
    }
    return max;
}

console.log(sumArray(array));