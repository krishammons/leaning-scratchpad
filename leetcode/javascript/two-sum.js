var twoSum = function(nums, target) {
    const seen = {};

    for(let i = 0; i < nums.length; i++) {
        const num = nums[i];
        const complement = target - num;

        if(complement in seen) {
            return [seen[complement], i];
        }

        seen[num] = i;
    }

    return [];
};