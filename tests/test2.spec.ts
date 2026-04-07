import { expect, test } from "@playwright/test";
//working with objects as parameters in TypeScript

//Solution 1: Pass an Object Type Directly
export const addTwoNumbers = (params: { first: number; second: number }) => {
  return params.first + params.second;
};

test("Solution 1- add two numbers", () => {
  expect(addTwoNumbers({ first: 5, second: 5 })).toEqual(10);
});
//-----------------------------------------------------------
//Solution 2: Create a Named Type

type AddParams = {
  first: number;
  second: number;
};
export const sumTwoNumbers = (parameters: AddParams) => {
  return parameters.first + parameters.second;
};

test("Solution 2- add two numbers", () => {
  expect(sumTwoNumbers({ first: 5, second: 5 })).toEqual(10);
});
//----------------------------------------------------------------------
//Solution 3: Create an Interface
interface AddNumbers {
  first: number;
  second: number;
}
export const addTwoNumbersWithInterface = (params: AddNumbers) => {
  return params.first + params.second;
};

test("Solution 3- add two numbers", () => {
  expect(addTwoNumbersWithInterface({ first: 5, second: 5 })).toEqual(10);
});
