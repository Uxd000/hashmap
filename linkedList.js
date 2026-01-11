import Node from "./node.js";

class LinkedList{
    
    constructor(list){
        this.list=list;
    }


    append(key,value){
        if(!this.list){
            this.list = new Node(key,value);
        }else{

            const appendNode = (node) => {
                if(node.nextNode){
                    appendNode(node.nextNode);
                } else {
                    node.nextNode = new Node(key,value);
                }
            };
            
            appendNode(this.list);
        }
            
    }


    size(){
        if(!this.list){
            return 0;
        }else{

            const sizeOfList = (node,numberOfNodes) => {
                if(node.nextNode){
                    numberOfNodes++;
                    return sizeOfList(node.nextNode,numberOfNodes);
                }
                return numberOfNodes;
            };

            return sizeOfList(this.list,1);

        }

    }



    contains(key){
        if(!this.list) return false;
        else{
            const containKey = (i) => {

                if(i.key === key){
                    return true;
                }

                if(!i.nextNode){
                    return false;
                }

                return containKey(i.nextNode);

            };

            return containKey(this.list);
        }
    }


    keyValue(key) {
        const arrOfKeyValue = [];
        if (!this.list) return arrOfKeyValue;

        if (Array.isArray(this.list)) {
            const recursive = (node) => {
                arrOfKeyValue.push(node[key]);
                if (!node.nextNode) return;
                return recursive(node.nextNode);
            };
            this.list.filter(Boolean).forEach(recursive);
        } else {
            const recursive = (node) => {
                arrOfKeyValue.push(node[key]);
                if (!node.nextNode) return;
                return recursive(node.nextNode);
            };
            recursive(this.list);
        }

        return arrOfKeyValue;
    }

    entries() {
        const arrOfKeyValue = [];
        if (!this.list) return arrOfKeyValue;

        if (Array.isArray(this.list)) {
            const recursive = (node) => {
                arrOfKeyValue.push([node.key, node.value]);
                if (!node.nextNode) return;
                return recursive(node.nextNode);
            };
            this.list.filter(Boolean).forEach(recursive);
        } else {
            const recursive = (node) => {
                arrOfKeyValue.push([node.key, node.value]);
                if (!node.nextNode) return;
                return recursive(node.nextNode);
            };
            recursive(this.list);
        }

        return arrOfKeyValue;
    }

    update(key, value) {
        const recursive = (node) => {
        if (node.key === key) {
            node.value = value;
        }
        if (!node.nextNode) return;

        recursive(node.nextNode);
        };

        recursive(this.list);
    }

    get(key) {
        const recursive = (node) => {
        if (node.key === key) {
            return node.value;
        }
        if (!node.nextNode) return null;

        return recursive(node.nextNode);
        };

        return recursive(this.list);
    }

    findIndex(key) {
        if (!this.list) return -1;
        else {
        const recursive = (node, index) => {
            if (node.key === key) {
            return index;
            }
            if (!node.nextNode) return -1;

            index++;
            return recursive(node.nextNode, index);
        };

        return recursive(this.list, 0);
        }
    }

    display() {
        console.log(this.list);
    }
    




}

export default LinkedList;