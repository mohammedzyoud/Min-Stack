const MinStack = require("./MinStack");

describe("MinStack", () => {
  let minStack;

  beforeEach(() => {
    minStack = new MinStack();
  });

  test("retrieves the minimum element", () => {
    minStack.push(15);
    minStack.push(7);
    minStack.push(12);
    minStack.push(3);
    expect(minStack.getMin()).toBe(3);
  });

  test("updates min after popping", () => {
    minStack.push(15);
    minStack.push(7);
    minStack.push(12);
    minStack.push(3);
    minStack.pop();
    expect(minStack.getMin()).toBe(7);
  });

  test("updates min after pushing smaller element", () => {
    minStack.push(15);
    minStack.push(7);
    expect(minStack.getMin()).toBe(7);
    minStack.push(2);
    expect(minStack.getMin()).toBe(2);
  });

  test("checks if stack is empty", () => {
    expect(minStack.isEmpty()).toBe(true);
    minStack.push(10);
    expect(minStack.isEmpty()).toBe(false);
  });

  test("returns the top element", () => {
    minStack.push(5);
    minStack.push(8);
    expect(minStack.top()).toBe(8);
  });
});
