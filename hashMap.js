import Node from "./node";
import LinkedList from "./linkedList";


class hashMap{
    capacity = 16;

    constructor(){
        this.loadFactor = 0.75;
        this.capacityNew = capacity;
        this.arrayOfBucket = [];
    }

    hash(key){
        let hashCode = 0;

        const primeNumber = 31;

        for(let i = 0 ; i< key.length ; i++){
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacityNew;
        }

        return hashCode;
    }

    set(key,value){
        const hashCode = this.hash(key);

        if(!this.arrayOfBucket[hashCode])
            this.arrayOfBucket[hashCode] = new Node(key,value);
        
        const list = new LinkedList(this.arrayOfBucket[hashCode]);

        const contains = list.includes(key);

        if(contains){
            list.update(key,value);
        } else {
            list.append(key,value);

            if(this.length() > this.capacityNew * this.loadFactor){
                this.capacityNew = this.capacityNew + this.capacity;
            }
        }
    }
    

    get(key){

        const hashCode = this.hash(key);

        if(!this.arrayOfBucket[hashCode]) return false;

        const list = new LinkedList(this.arrayOfBucket[hashCode]);

        return list.get(key);

    }


    has(key){

        const hashCode = this.hash(key);

        if(!this.arrayOfBucket[hashCode]) return false;

        const list = new LinkedList(this.arrayOfBucket[hashCode]);

        return list.includes(key);
    }


    remove(key){

        const hashCode = this.hash(key);

        if(!this.arrayOfBucket[hashCode]) return false;

        this.arrayOfBucket[hashCode] = null;
        
        return true;
    }


    length(key){

        let total = 0;

        for(let bucket of this.arrayOfBucket){
            if (!bucket) continue;

            const list = new LinkedList(bucket);
            total += list.size();
        }

        return total;
    }


    clear(){
        this.arrayOfBucket.splice(0);
    }


    getKeys(){

        const list = new LinkedList(this.arrayOfBucket);
        return list.keyValue("key");
    }


    getValues(){
        const list = new LinkedList(this.arrayOfBucket);
        return list.keyValue("value");
    }


    getEntries(){
        const list = new LinkedList(this.arrayOfBucket);
        return list.entries();
    }


    display(){
        console.log("Array of Buckets",
            this.arrayOfBucket,
            "New Capacity",
            this.capacityNew
        );
    }

}

export default hashMap;