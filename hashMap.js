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


    
}