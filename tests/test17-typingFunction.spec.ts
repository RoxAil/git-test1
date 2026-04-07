import { test } from "@playwright/test";
//import { Equal, Expect } from "./helpers/type-utils";

type Expect<T extends true | false> = T;

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
    ? true
    : false;
/**
 * How do we type onFocusChange?
 */

//You can declare a function type using this syntax: type FocusListener = (isFocused: boolean) => void;
//const addListener = (onFocusChange: FocusListener) => {

const addListener = (
  onFocusChange: (isFocused: boolean, isGreat?: boolean) => void
) => {
  if (typeof window !== "undefined") {
    window.addEventListener("focus", () => {
      onFocusChange(true);
    });

    window.addEventListener("blur", () => {
      onFocusChange(false);
    });
  }
};

addListener((isFocused) => {
  console.log({ isFocused });

  type tests = [Expect<Equal<typeof isFocused, boolean>>];
});
