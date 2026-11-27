class Solution {
    hasDuplicate(nums) {
        let map = new Map();

        for (let i in nums) {
            map.set(nums[i], (map.get(nums[i]) || 0) + 1);
        }

        for (let [key, value] of map) {
            if (value > 1) return true;
        }

        return false;
    }
}
