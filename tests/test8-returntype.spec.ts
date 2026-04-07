import { test, expect } from "@playwright/test";
interface User {
  id: number;
  firstName: string;
  lastName: string;
  role: "admin" | "user" | "super-admin";
  posts: Array<Post>;
}

interface Post {
  id: number;
  title: string;
}

const makeUser = (): User => {
  //specify what this function can return  : User
  return {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    role: "admin",
    posts: [
      {
        id: 1,
        title: "First Post"
      }
    ]
  };
};

test("Make user", () => {
  const user = makeUser();
  //type check
  expect(typeof user.id).toBe("number");
  expect(typeof user.firstName).toBe("string");
  expect(typeof user.lastName).toBe("string");

  // role type check (Enums/Literal types)
  expect(["super-admin", "admin", "user"]).toContain(user.role);

  //   expect(typeof user.posts[0]!.id).toBe("number");
  //   expect(typeof user.posts[0]!.title).toBe("string");
  // Verifică dacă există cel puțin un post
  expect(user.posts.length).toBeGreaterThan(0);

  // Acum TypeScript nu se mai plânge
  expect(typeof user.posts[0]?.id).toBe("number");
  expect(typeof user.posts[0]?.title).toBe("string");

  console.log(user);
});
