/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfUnique = function(nums) {
    let sum = 0;

    for(let n of nums) {
        if(nums.indexOf(n) === nums.lastIndexOf(n)) {
            sum += n;
        }
    }

    return sum;
};