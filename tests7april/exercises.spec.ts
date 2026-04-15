import { expect, test } from "@playwright/test";

interface BlogPost {
  title: string;
  id: number;
  tags?: string[]; //(array of strings).
  status: blogStatus;
}

type blogStatus = "draft" | "published" | "archived";
const blogPosts: BlogPost[] = [
  {
    title: "How to train your dragon",
    id: 1,
    tags: ["dragons", "training"],
    status: "draft"
  },
  {
    title: "Node.js for beginners",
    id: 2,
    status: "published"
  },
  {
    title: "React for beginners",
    id: 3,
    status: "published"
  }
];
//=====================================================
function formatPrice(price: number | string) {
  if (typeof price === "number") {
    return "$" + price;
  } else {
    return price;
  }
}
test("format price", () => {
  expect(formatPrice(100)).toBe("$100");
  expect(formatPrice("100")).toBe("100");
});
//------------------------------------
interface User {
  id: number;
  username: string;
  isOnline: boolean;
}

const users: User[] = [
  {
    id: 1,
    username: "jane_doe",
    isOnline: true
  },
  {
    id: 2,
    username: "john_doe",
    isOnline: false
  },
  {
    id: 3,
    username: "jane_smith",
    isOnline: true
  },
  {
    id: 4,
    username: "john_smith",
    isOnline: false
  }
];
function fetchUser(userId: number): User | undefined {
  const user = users.find((user) => user.id === userId);
  return user;
}
test("user test", () => {
  // console.log(fetchUser(4));
  const name = fetchUser(4).username; //: TypeScript is worried because your function signature says it returns User | undefined. Even though we can see ID 4 exists in your hardcoded array, TypeScript sees the possibility of undefined (like if you called fetchUser(99)). Correct: const name = fetchUser(4)?.username;
  expect(name).toBe("john_smith");
  console.log(name);
});
//===========================================
function getDefaultLastItem<T>(array: T[]): T | null {
  if (array.length === 0) {
    return null;
  } else {
    return array[array.length - 1];
  }
  //return array.length >0 ? array[array.length-1]: undefined
}

test("getDefaultLastItem", () => {
  console.log(getDefaultLastItem([1, 2, 3]));
  const res = getDefaultLastItem([1, 2, 3]);
  expect(typeof res!).toBe("number");
  expect(res).not.toBeNull();

  console.log(getDefaultLastItem(["a", "b", "c"]));
  expect(typeof getDefaultLastItem(["a", "b", "c"])).toBe("string");

  const item = getDefaultLastItem([null]);
  console.log(item);
  expect(item).toBeNull();
});
//===================================================
interface CreditCard {
  type: "credit-card";
  cardNumber: string;
  expirationDate: string;
  cardHolder: string;
  cvv: number;
}

interface PayPal {
  type: "paypal";
  email: string;
  password: string;
}

type PaymentMethod = CreditCard | PayPal;

const meth: PaymentMethod = {
  type: "credit-card",
  cardNumber: "1234-1234-1234-1234",
  expirationDate: "12/24",
  cardHolder: "John Doe",
  cvv: 123
};

// function processPayment(method: PaymentMethod) {
//   if ("cardNumber" in method) {
//     console.log("Processing credit card payment");
//   } else if ("email" in method) {
//     console.log("Processing PayPal payment");
//   }
// }

function processPayment(method: any) {
  switch (method.type) {
    case "credit-card":
      console.log(`Charging card:${method.email}`);
      break;
    case "paypal":
      console.log(`Redirecting to ${method.email}`);
      break;
  }
}
test("process payment", () => {
  processPayment(meth);
});
//=====================================================
// * Create a type called UserLoginCredentials that only contains the username and password from TestUser (Use Pick).

// ** Create a type called NewUserRequest that contains everything from TestUser except the id (Use Omit).

// *** Write a function validateLogin that accepts UserLoginCredentials as a parameter
type testUser = {
  id: number;
  username: string;
  password: string;
  email: string;
  role: "admin" | "editor" | "viewer";
  lastLogin?: string;
};
type UserLoginCredential = Pick<testUser, "username" | "password">;
const userLoginCredential: UserLoginCredential = {
  username: "jane_doe",
  password: "1234"
};

type NewUserRequest = Omit<testUser, "id">;
const newUserRequest: NewUserRequest = {
  username: "jane_doe",
  password: "1234",
  email: "jane_doe@me.com",
  role: "admin"
};

function validateLogin(input: UserLoginCredential): boolean {
  return input.username === "jane_doe" && input.password === "1234";
}
//----------------------------------------------------------------------

interface Car {
  make: string;
  model: string;
  year?: number;
}

const myCar: Readonly<Car> = {
  make: "Tesla",
  model: "Model 3"
};

//myCar.year = 2024;
// Using Partial makes 'model' optional, so we must narrow it!
// function printCarModel(car: Partial<Car>) {
//   if (car.model) {
//     console.log(car.model.toUpperCase());
//   }
// }
function printCarModel(car: Car) {
  console.log(car.model.toUpperCase());
  console.log(car.make.toUpperCase());
}

test("print car model", () => {
  printCarModel({ make: myCar.make, model: myCar.model });
});
//===============
type Status = "shipped" | "pending";
interface OrderX {
  id: number;
  item: string;
  amount: number;
  status: Status;
}

const orders: OrderX[] = [
  { id: 1, item: "Laptop", amount: 1200, status: "shipped" },
  { id: 2, item: "Mouse", amount: 25, status: "pending" }
];
function getOrderSummary(order: OrderX): string | undefined {
  return `Order ${order.id} for ${order.item} costs $${order.amount}. Status: ${order.status}`;
}

test("get order summary", () => {
  console.log(getOrderSummary(orders[0]));
});
