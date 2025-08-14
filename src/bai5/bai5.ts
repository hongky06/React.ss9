abstract class DataStore <T>  {
    private data: T[]
    constructor(data: T[]){
        this.data = data
    }
    add(item : T) : void {
        this.data.push(item)
    }
    getAll(): T[] {
        return this.data
    }

    remove(index:number):void {
        for (const i of this.data) {
            if(i === index) {
                this.data.splice(index,1);
            }
        }
    }
}  
class NumberStore extends DataStore<number> {}
const store = new  NumberStore([1,2,3,4])
store.remove(2);
console.log(store.getAll()); 