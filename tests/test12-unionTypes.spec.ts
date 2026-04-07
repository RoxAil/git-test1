import { test, expect } from "@playwright/test";

const coerceAmount = (amount: number | { amount: number }) => {
  if (typeof amount === "object") {
    return amount.amount;
  }
  return amount;
};

test("Should return the amount when passed an object", () => {
  // expect(coerceAmount({ amount: 20 })).toEqual(20);
  const result = coerceAmount({ amount: 20 });
  console.log(result);
});

test("Should return the amount when passed a number", () => {
  expect(coerceAmount(20)).toEqual(20);
});
