function mergeObjects <T, U>(a:T , b :U):T & U {
    return {...a , ...b}
}

let person = { name: "Join" }
let job = { role: "Developer" }
const merged = mergeObjects(person, job);
console.log(merged)
