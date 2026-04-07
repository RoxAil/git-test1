import { test } from "@playwright/test";
//import { Equal, Expect } from "./helpers/type-utils";

type Expect<T extends true | false> = T;

type Equal<X, Y> =
  (<T>() => T extends X ? 1 : 2) extends <T>() => T extends Y ? 1 : 2
    ? true
    : false;

interface User {
  id: string;
  firstName: string;
  lastName: string;
}
/**
 * How do we create a new object type with _only_ the
 * firstName and lastName properties of User?
 */

type MyType = Omit<User, "id">;
//type MyType = Pick<User, "firstName" | "lastName">;

type tests = [Expect<Equal<MyType, { firstName: string; lastName: string }>>];
