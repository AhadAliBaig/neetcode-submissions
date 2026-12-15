class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        let seen = new Map() 

        seen.set(nums[0], 0)
        for(let i =1; i < nums.length; i++){

            let needed = target - nums[i]

            if(seen.has(needed) )
            {
                return [seen.get(needed),i]
            }
            seen.set(nums[i], i)
        }

        return []


    }
}
