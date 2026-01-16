import { divide } from "../src/calculator.js";

describe("divide", () => {
  test("successfully divides two numbers correctly", () => {
    expect(divide(6, 3)).toBe(2);
  });

  test("throws error if any argument is not a number", () => {
    expect(() => divide("7", 1)).toThrow(TypeError);
    expect(() => divide(4, "2")).toThrow("Both arguments must be numbers");
  });

  test("throws when either argument is NaN (first is NaN)", () => {
    expect(() => divide(NaN, 4)).toThrow(TypeError);
    expect(() => divide(NaN, 5)).toThrow("Arguments cannot be NaN");
  });

  test("throws when either argument is NaN (second is NaN)", () => {
    expect(() => divide(5, NaN)).toThrow(TypeError);
    expect(() => divide(7, NaN)).toThrow("Arguments cannot be NaN");
  });

  test("throws RangeError on division by zero", () => {
    expect(() => divide(5, 0)).toThrow(RangeError);
    expect(() => divide(5, 0)).toThrow("Division by zero is not allowed");
  });
});
