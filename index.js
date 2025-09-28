const MinStack = require("./MinStack");

const minStack = new MinStack();

// Push elements
minStack.push(15); // Top -> 15 (min: 15)
minStack.push(7);  // Top -> 7 -> 15 (min: 7)
minStack.push(12); // Top -> 12 -> 7 -> 15 (min: 7)
minStack.push(3);  // Top -> 3 -> 12 -> 7 -> 15 (min: 3)

// Print stack
minStack.printStack();

// Get minimum element
console.log("Current Min:", minStack.getMin());

// Pop top element
console.log("Popped:", minStack.pop());

// Print stack after pop
minStack.printStack();

// Get new minimum
console.log("New Min:", minStack.getMin());

// Peek top element
console.log("Top Element:", minStack.top());

// Push another element
minStack.push(2);
minStack.printStack();
console.log("New Min after push:", minStack.getMin());

// Check if stack is empty
console.log("Is Empty?", minStack.isEmpty());
