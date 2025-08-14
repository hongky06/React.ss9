function mergeObjects(a, b) {
    return { ...a, ...b };
}
let person = { name: "Join" };
let job = { role: "Developer" };
const merged = mergeObjects(person, job);
console.log(merged);
export {};
//# sourceMappingURL=bai3.js.map