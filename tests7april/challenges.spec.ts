import { expect, test } from "@playwright/test";

const gameScores = [14, 21, 33, 42, 59];
const favoriteThings = [
  "raindrops on roses",
  "whiskers on kittens",
  "bright copper kettles",
  "warm woolen mittens"
];
const voters = [
  { name: "Alice", age: 42 },
  { name: "Bob", age: 77 }
];

function getLastItem<PlaceholderType>(
  array: PlaceholderType[]
): PlaceholderType | undefined {
  return array[array.length - 1];
}
test("Generic function getLastItem", () => {
  ``;
  // console.log(typeof getLastItem(gameScores)); // number
  // console.log(typeof getLastItem(favoriteThings)); // string
  // console.log(typeof getLastItem(voters)); // object
  console.log(getLastItem(gameScores)); // 59
  console.log(getLastItem(favoriteThings)); // "warm woolen mittens"
  console.log(getLastItem(voters)); // { name: "Bob", age: 77 }
});
