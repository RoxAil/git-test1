import { test, expect } from "@playwright/test";

const guitarists = new Set<string>(); //<t> this is a type argument, it specifies that this Set will only contain strings

guitarists.add("Jimi Hendrix");
guitarists.add("Eric Clapton");

test("Should contain Jimi and Eric", () => {
  expect(guitarists.has("Jimi Hendrix")).toEqual(true);
  expect(guitarists.has("Eric Clapton")).toEqual(true);

  // @ts-expect-error - this line is expected to cause a TypeScript error because we're trying to add a number to a Set that is defined to only contain strings
  guitarists.add(2);

  const guitaristsAsArray = Array.from(guitarists);
  console.log(guitaristsAsArray); //[ 'Jimi Hendrix', 'Eric Clapton', 2 ]
  // type tests = [expect<typeof guitaristsAsArray, string[]>];
});
