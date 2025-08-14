class DataStore {
    data;
    constructor(data) {
        this.data = data;
    }
    add(item) {
        this.data.push(item);
    }
    getAll() {
        return this.data;
    }
    remove(index) {
        for (const i of this.data) {
            if (i === index) {
                this.data.splice(index, 1);
            }
        }
    }
}
class NumberStore extends DataStore {
}
const store = new NumberStore([1, 2, 3, 4]);
store.remove(2);
console.log(store.getAll());
export {};
//# sourceMappingURL=bai5.js.map