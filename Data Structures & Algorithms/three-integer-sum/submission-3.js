class Solution {
    threeSum(nums) {
        let sorted_nums = nums.sort((a, b) => a - b);

        let i = 0;
        let arr = [];

        while (i < sorted_nums.length - 2) {
            let j = i + 1,
                k = sorted_nums.length - 1;

            if (i > 0 && sorted_nums[i] === sorted_nums[i - 1]) {
                i++;
                continue;
            }

            while (j < k) {
                if (sorted_nums[i] === -(sorted_nums[j] + sorted_nums[k])) {
                    arr.push([sorted_nums[i], sorted_nums[j], sorted_nums[k]]);
                    k--;
                    j++;

                    while (j < k && sorted_nums[j] === sorted_nums[j-1]) j++;
                    while (j < k && sorted_nums[k] === sorted_nums[k+1]) k--;
                } else if (sorted_nums[i] > -(sorted_nums[j] + sorted_nums[k])) k--;
                else j++;
            }

            i++;
        }

        return arr;
    }
}
