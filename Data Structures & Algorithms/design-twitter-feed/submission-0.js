class Twitter {
    constructor() {
        this.time = 0;
        this.tweets = new Map();     // userId -> [{ time, tweetId }]
        this.following = new Map();  // userId -> Set of followeeIds
    }

    /**
     * @param {number} userId
     * @param {number} tweetId
     * @return {void}
     */
    postTweet(userId, tweetId) {
         if (!this.tweets.has(userId)) {
            this.tweets.set(userId, []);
        }
        this.tweets.get(userId).push({ time: this.time++, tweetId });
    }

    /**
     * @param {number} userId
     * @return {number[]}
     */
    getNewsFeed(userId) {
        const heap = new MaxPriorityQueue((x) => x.time);   // temporary, only for this feed
        const people = new Set(this.following.get(userId)).add(userId);

        const pushTweet = (list, index) => {
            if (index >= 0) heap.enqueue({ ...list[index], list, index });
        };

        for (const id of people) {
            const list = this.tweets.get(id);
            if (list) pushTweet(list, list.length - 1);     // each person's newest
        }

        const feed = [];
        while (heap.size() && feed.length < 10) {
            const { tweetId, list, index } = heap.dequeue();
            feed.push(tweetId);
            pushTweet(list, index - 1);                     // same person's next older
        }
        return feed;
    }

    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    follow(followerId, followeeId) {
        if (!this.following.has(followerId)) {
            this.following.set(followerId, new Set());
        }
        this.following.get(followerId).add(followeeId);
    }



    /**
     * @param {number} followerId
     * @param {number} followeeId
     * @return {void}
     */
    unfollow(followerId, followeeId) {
        this.following.get(followerId)?.delete(followeeId);
    }
}
