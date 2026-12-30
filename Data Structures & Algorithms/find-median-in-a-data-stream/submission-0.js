class MedianFinder {
    constructor() {
        this.small = new MaxPriorityQueue();   // lower half
        this.large = new MinPriorityQueue();   // upper half
    }

    addNum(num) {
        this.small.enqueue(num);
        this.large.enqueue(this.small.dequeue());

        if (this.large.size() > this.small.size()) {
            this.small.enqueue(this.large.dequeue());
        }
    }

    findMedian() {
        if (this.small.size() > this.large.size()) {
            return this.small.front();
        }
        return (this.small.front() + this.large.front()) / 2;
    }
}