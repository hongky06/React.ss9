function firstMatch<T>(array: T[], predicate: (item: T) => boolean): T | undefined {
    for (const item of array) {
        if (predicate(item)) {
            return item;
        }
    }
    return undefined;
}

console.log(firstMatch([1, 2, 4, 6], n => n % 2 === 0)); // 2

console.log(firstMatch(["cat", "house", "car"], word => word.length > 4)); // "house"

console.log(firstMatch([1,2,3], n => n > 10)); // undefined
