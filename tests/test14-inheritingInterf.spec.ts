import { test } from "@playwright/test";
//import { Equal, Expect } from "./helpers/type-utils";
//  * Here, the id property is shared between all three
//  * interfaces. Can you find a way to refactor this to
//  * make it more DRY?

type Expect<T extends true | false> = T;

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
    ? true
    : false;

interface Base {
  id: string;
}
interface User extends Base {
  //id: string;
  firstName: string;
  lastName: string;
}

interface Post extends Base, User {
  //id: string;
  title: string;
  body: string;
}

const post: Post = {
  id: "1",
  firstName: "John",
  lastName: "Doe",
  title: "First Post",
  body: "This is the first post"
};

interface Comment extends Base {
  //id: string;
  comment: string;
}

type tests = [
  Expect<Equal<User, { id: string; firstName: string; lastName: string }>>,
  Expect<Equal<Post, { id: string; title: string; body: string }>>,
  Expect<Equal<Comment, { id: string; comment: string }>>
];
