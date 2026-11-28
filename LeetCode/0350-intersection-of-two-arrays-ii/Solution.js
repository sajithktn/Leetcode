/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
var intersect = function(nums1, nums2) {
     let result = [];

    for (let num of nums1) {
        if (nums2.includes(num)) {
            result.push(num);
            nums2.splice(nums2.indexOf(num), 1);
        }
    }

    return result;
};