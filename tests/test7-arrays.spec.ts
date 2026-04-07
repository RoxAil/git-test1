import { test, expect } from "@playwright/test";
interface User {
  id: number;
  firstName: string;
  lastName: string;
  role: "admin" | "user" | "super-admin";
  posts: Post[];
  //posts: Array<Post>;
  //
  //alternative way to define the posts array - this is a generic type syntax in TypeScript, where Array<T> is a generic type that takes another type T as a parameter.
}
interface Post {
  id: number;
  title: string;
}

export const defaultUser: User = {
  id: 1,
  firstName: "John",
  lastName: "Doe",
  role: "admin",
  posts: [
    {
      id: 1,
      title: "First Post"
    },
    {
      id: 2,
      title: "Second Post"
    }
  ]
};

test("User should have posts", () => {
  console.log(defaultUser);
});
