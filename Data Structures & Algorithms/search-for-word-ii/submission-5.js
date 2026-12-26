class Trie {
    constructor() {
        this.childrens = new Map();
        this.idx = -1;
        this.ref = 0;
    }

    addWord(word, idx) {
        let curr = this;
        curr.ref++;
        for (let c of word) {
            if(!curr.childrens.get(c)) {
                curr.childrens.set(c,new Trie());
            }
            curr = curr.childrens.get(c);
            curr.ref++;
        };
        curr.idx = idx;
    }

    getChildren(w) {
        return this.childrens.get(w);
    }

    setChildren(w, val) {
        return this.childrens.set(w, val);
    }
}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
        const rows = board.length;
        const columns = board[0].length;
        const res = [];
        const root = new Trie();
        for (let i = 0; i < words.length; i++) {
            root.addWord(words[i], i);
        }

        const dfs = (r,c,node) => {
            if(r>=rows || c>=columns || r<0 || c<0 || board[r][c]==="*" || !node.getChildren(board[r][c])) return 0;
            const word = board[r][c];

            const currNode = node;
            let found = 0;

            const nextNode = node.getChildren(word);
            board[r][c] = "*";
            if(nextNode.idx !== -1) {
                console.log("FOUND", nextNode.idx);
                res.push(words[nextNode.idx]);
                nextNode.idx = -1;
                found++;
            }

            found+=dfs(r+1,c,nextNode);
            found+=dfs(r-1,c,nextNode);
            found+=dfs(r,c+1,nextNode);
            found+=dfs(r,c-1,nextNode);

            board[r][c] = word;
            currNode.ref = currNode.ref - found;
            if(currNode.ref === 0) {
                currNode.setChildren(word,null);
            }
            return found;
        }

        for (let i = 0; i< rows; i++) {
            for (let j = 0; j<columns; j++) {
                root.ref -= dfs(i,j,root);
            }
        }

        return res;
    }
}
