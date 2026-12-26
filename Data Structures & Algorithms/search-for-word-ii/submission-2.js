class TrieNode {
    constructor() {
        this.children = new Map();
        this.idx = -1;
        this.refs = 0;
    }

    /**
     * @param {string} word
     * @param {number} i
     * @return {void}
     */
    addWord(word, i) {
        let cur = this;
        cur.refs++;
        for (const c of word) {
            if (!cur.children.get(c)) {
                cur.children.set(c, new TrieNode());
            }
            cur = cur.children.get(c);
            cur.refs++;
        }
        cur.idx = i;
    }
}

class Solution {
    /**
     * @param {character[][]} board
     * @param {string[]} words
     * @return {string[]}
     */
    findWords(board, words) {
        const root = new TrieNode();
        for (let i = 0; i < words.length; i++) {
            root.addWord(words[i], i);
        }

        const ROWS = board.length,
            COLS = board[0].length;
        const res = [];

        const dfs = (r,c,node)=>{
            if(r < 0 || c<0 || r>=ROWS || c>=COLS || board[r][c] === "*" || !node.children.get(board[r][c])) return 0;

            const word = board[r][c];

            const prevNode = node;
            const nextNode = node.children.get(word);
            let found = 0;
            let tmp = board[r][c];
            board[r][c] = '*';

            if(nextNode.idx !== -1) {
               res.push(words[nextNode.idx]); 
               nextNode.idx = -1;
               found++;
            }

            found += dfs(r+1,c,nextNode);
            found += dfs(r-1,c,nextNode);
            found += dfs(r,c+1,nextNode);
            found += dfs(r,c-1,nextNode);

            board[r][c] = tmp;
            nextNode.refs -= found;
            if (nextNode.refs === 0) {
                prevNode.children.set(word,null);
            }
            return found;
        }

        for (let r = 0; r < ROWS; r++) {
            for (let c = 0; c < COLS; c++) {
                root.refs -= dfs(r, c, root);
            }
        };
       
        return Array.from(res);
    }

    
}