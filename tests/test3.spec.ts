import { test, expect } from "@playwright/test";
//optional properties in TypeScript
export const getName = (params: { first: string; last?: string }) => {
  if (params.last) {
    return `${params.first} ${params.last}`;
  }
  return params.first;
};

test("Get full name", () => {
  const fullName = getName({ first: "John" });
  console.log(fullName); // Output: "John"
});
//---------------------------------------

// Optional Parameters in TypeScript
export const getName2 = (first2: string, last2?: string) => {
  if (last2) {
    return `${first2} ${last2}`;
  }
  return first2;
};
test("Should work with just the first name", () => {
  const name = getName2("Matt");
  expect(name).toEqual("Matt");
});
