import { add, subtract } from "../src/math";

describe("math", () => {
  describe("add", () => {
    it("adds two positive numbers", () => {
      expect(add(2, 3)).toBe(5);
    });
    it("adds negative numbers", () => {
      expect(add(-1, -2)).toBe(-3);
    });
    it("adds zero", () => {
      expect(add(0, 5)).toBe(5);
    });
  });

  describe("subtract", () => {
    it("subtracts two numbers", () => {
      expect(subtract(5, 3)).toBe(2);
    });
    it("returns negative when second is larger", () => {
      expect(subtract(3, 5)).toBe(-2);
    });
  });
});
