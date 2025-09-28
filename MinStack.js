class MinStack {
  constructor() {
    this.stack = [];
    this.minStack = [];
  }

  push(value) {
    this.stack.push(value);
    if (this.minStack.length === 0 || value <= this.getMin()) {
      this.minStack.push(value);
    }
  }

  pop() {
    if (this.isEmpty()) return null;
    const popped = this.stack.pop();
    if (popped === this.getMin()) {
      this.minStack.pop();
    }
    return popped;
  }

  top() {
    return this.isEmpty() ? null : this.stack[this.stack.length - 1];
  }

  isEmpty() {
    return this.stack.length === 0;
  }

  getMin() {
    return this.minStack.length === 0 ? null : this.minStack[this.minStack.length - 1];
  }

  printStack() {
    console.log("Top -> " + this.stack.slice().reverse().join(" -> "));
  }
}

module.exports = MinStack;
