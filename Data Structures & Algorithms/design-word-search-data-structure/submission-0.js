class Trie {
    constructor() {
        this.children = new Map();
        this.end = false;
    }
}

class WordDictionary {
    constructor() {
        this.root = new Trie();
    }

    /**
     * @param {string} word
     * @return {void}
     */
    addWord(word) {
        let curr = this.root;
        for (let w of word) {
            if(!curr.children.has(w)) {
                curr.children.set(w,new Trie());
            }
            curr = curr.children.get(w);
        }
        curr.end = true;
    }

    /**
     * @param {string} word
     * @return {boolean}
     */
    search(word) {
        let searchBegin = 0;
        const ch = word.split("");
        const len = ch.length;
        let nodesToSearch = [this.root];
        let matches = 0;
        while(searchBegin<len) {
            const w = ch[searchBegin];
            let nextQueue = [];
            if(w===".") {
                while(nodesToSearch.length) {
                    const node = nodesToSearch.pop();
                    const allChilds = node.children.values();
                    nextQueue = [...nextQueue, ...allChilds];
                }
            } else {
                while(nodesToSearch.length) {
                    const node = nodesToSearch.pop();
                    if(node.children.has(w)) {
                        nextQueue.push(node.children.get(w));
                    }
                }
            }
            nodesToSearch = nextQueue;
            searchBegin++;
        };
        nodesToSearch.forEach(ele=>{
            if(ele.end) matches++;
        });
        return matches>0;
    }
}
