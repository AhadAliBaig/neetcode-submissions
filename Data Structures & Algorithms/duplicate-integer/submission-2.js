class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */

   
    nums = [1, 2, 3, 3]

    hasDuplicate(nums) {
       let set = new Set();

        for(let i = 0; i < nums.length; i ++){
            if(set.has(nums[i])){
                return true
            }
            set.add(nums[i],i)
        }
        return false
    }
}
