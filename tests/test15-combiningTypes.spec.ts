import { test, expect } from "@playwright/test";

interface User {
  id: string;
  firstName: string;
  lastName: string;
}

interface Post {
  id: string;
  title: string;
  body: string;
}
/**
 * How do we type this return statement so it's both
 * User AND { posts: Post[] }
 */
// type DefaultUserAndPosts =  User & { posts: Post[] } & { age: number}

// export const getDefaultUserAndPosts = (): DefaultUserAndPosts => {

export const getDefaultUserAndPosts = (): User & { posts: Post[] } & {
  age: number;
} => {
  return {
    id: "1",
    firstName: "Matt",
    lastName: "Pocock",
    age: 30,
    posts: [
      {
        id: "1",
        title: "How I eat so much cheese",
        body: "It's pretty edam difficult"
      }
    ]
  };
};

test("Combining types", () => {
  const userAndPosts = getDefaultUserAndPosts();

  console.log(userAndPosts.posts[0]);
  console.log("\n", userAndPosts);
});
