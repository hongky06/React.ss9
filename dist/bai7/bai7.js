function updateUser(user, updates) {
    return { ...user, ...updates };
}
const user = {
    id: 1,
    name: "Alice",
    email: "alice@example.com",
};
const updates = {
    name: "Alice Johnson",
};
const updatedUser = updateUser(user, updates);
console.log(updatedUser);
console.log(user);
export {};
//# sourceMappingURL=bai7.js.map