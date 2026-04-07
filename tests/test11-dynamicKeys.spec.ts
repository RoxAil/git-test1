import { test, expect } from "@playwright/test";

const createCache = () => {
  //const cache = {} as Record<string, string>; // This is a type assertion that tells TypeScript to treat the empty object as a Record where keys are strings and values are strings.
  const cache: Record<string, string> = {};
  //const cache: { [key: string]: string } = {}; // This is an alternative way to define the cache object, using an index signature to specify that it can have any number of properties with string keys and string values.

  const add = (id: string, value: string) => {
    cache[id] = value;
  };

  const remove = (id: string) => {
    delete cache[id];
  };

  return {
    cache,
    add,
    remove
  };
};

test("Should add values to the cache", () => {
  const cache = createCache();
  cache.add("123", "Matt");
  expect(cache.cache["123"]).toEqual("Matt");
});

test("Should remove values from the cache", () => {
  const cache = createCache();

  cache.add("123", "Matt");
  cache.remove("123");

  expect(cache.cache["123"]).toEqual(undefined);
});
