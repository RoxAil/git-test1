import { test, expect } from "@playwright/test";

//interface e { message: string },

const tryCatchDemo = (state: "fail" | "succeed") => {
  try {
    if (state === "fail") {
      throw new Error("Failure!");
    }
  } catch (e) {
    //or catch (e: unknown) {
    if (e instanceof Error) {
      return e.message;
    }
  }
};

test("Should return the message when it fails", () => {
  expect(tryCatchDemo("fail")).toEqual("Failure!");
});
