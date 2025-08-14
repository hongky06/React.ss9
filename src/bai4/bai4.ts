function withDefault<T>(a?: T): T | string {
    if (a === undefined) {
        return "default";
    }
    return a
}

console.log(withDefault()); 