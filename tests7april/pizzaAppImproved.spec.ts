import { expect, test } from "@playwright/test";

type Pizza = {
  id: number;
  name: string;
  price: number;
  size?: "small" | "medium" | "large";
};

type Order = {
  id: number;
  pizza: Pizza;
  status: orderStatus;
};
type orderStatus = "ordered" | "in-progress" | "completed" | "cancelled";
let cashInRegister: number = 100;
const orderQueue: Order[] = [];
let nextOrderId: number = 1;
let nextPizzaId: number = 1;

const menu: Pizza[] = [
  {
    id: nextPizzaId++,
    name: "Margherita",
    price: 8
  },
  {
    id: nextPizzaId + 1,
    name: "Pepperoni",
    price: 10
  },
  {
    id: nextPizzaId + 1,
    name: "Hawaiian",
    price: 10
  },
  {
    id: nextPizzaId + 1,
    name: "Veggie",
    price: 9
  }
];

function resetApp() {
  //const menuReset = [...menu];
  menu.length = 0;
  cashInRegister = 100;
  orderQueue.length = 0;
  nextOrderId = 1;
}

function addPizzaToMenu(pizzaObj: Omit<Pizza, "id">): Pizza {
  const newPizza: Pizza = {
    id: nextPizzaId++,
    ...pizzaObj
  };
  menu.push(newPizza);
  return newPizza;
}

// function addNewPizza(pizzaObj: Pizza): void {
//   menu.push(pizzaObj);
// }

function findPizzaByName(pizzaName: string): Pizza | undefined {
  const selectedPizza = menu.find((pizza) => pizza.name === pizzaName);
  if (!selectedPizza) {
    //throw new Error(`Pizza with name ${pizzaName} not found in the menu.`);
    //console.error(`Pizza with name ${pizzaName} not found in the menu.`);
    return;
  }
  return selectedPizza;
}

function placeOrder(pizzaName: string): Order | undefined {
  const selectedPizza = findPizzaByName(pizzaName);
  if (!selectedPizza) {
    console.error(`Pizza with name ${pizzaName} not found in the menu.`);
    return;
  }
  cashInRegister += selectedPizza.price;
  const order: Order = {
    id: nextOrderId++,
    pizza: selectedPizza,
    status: "ordered"
  };

  orderQueue.push(order);
  return order;
}

function updateOrder(
  orderId: number,
  newStatus: orderStatus
): Order | undefined {
  const foundOrder = orderQueue.find((order) => order.id === orderId);
  if (foundOrder) {
    foundOrder.status = newStatus;
    return foundOrder;
  } else {
    console.error(`Order with ID ${foundOrder} not found in the order queue.`);
  }
}
function getPizzaDetail(identifier: string | number): Pizza | undefined {
  if (typeof identifier === "string") {
    return menu.find(
      (pizza) => pizza.name.toLowerCase() === identifier.toLowerCase()
    );
  } else {
    if (typeof identifier === "number") {
      return menu.find((pizza) => pizza.id === identifier);
    } else {
      throw new Error(
        "Identifier must be either a string (pizza name) or a number (pizza ID)"
      );
    }
  }
}
//===================================================
function addToArray<T>(array: T[], item: T): T[] {
  array.push(item);
  return array;
}

addToArray<Pizza>(menu, {
  id: nextPizzaId++,
  name: "Chicken Bacon Ranch",
  price: 12
});

addToArray<Order>(orderQueue, {
  id: nextOrderId++,
  pizza: menu[2] as Pizza,
  status: "completed"
});

test("Add to array", () => {
  console.log(menu);
  console.log(orderQueue);
});
//=======================================================
test.describe("Pizza App", () => {
  test.beforeEach(() => {
    resetApp();
    addPizzaToMenu({
      name: "Chicken Bacon Ranch",
      price: 12
    });
    addPizzaToMenu({ name: "BBQ Chicken", price: 12 });
    addPizzaToMenu({ name: "Spicy Sausage", price: 11 });
  });

  test("Add pizza to menu", () => {
    const newP = addPizzaToMenu({
      name: "BlaBla",
      price: 21
    });

    expect(findPizzaByName("BlaBla")).toEqual(newP);
    console.log("Menu is:", "\n", menu);
  });

  test("Place order", () => {
    const initialCash = cashInRegister;
    const order1 = placeOrder("BBQ Chicken");

    expect(order1).toBeDefined();
    expect(order1?.pizza.name).toBe("BBQ Chicken");
    expect(cashInRegister).toBe(initialCash + order1!.pizza.price);
    //expect(orderQueue).toContainEqual(order1);
  });

  test("Update order", () => {
    const order1 = placeOrder("BBQ Chicken");

    const updated = updateOrder(order1!.id, "in-progress");
    expect(updated).toBeDefined();
    expect(updated?.status).toBe("in-progress");
  });

  test("incorrect pizza ordered", () => {
    const order = placeOrder("XYZ Pizza");
    expect(order).toBeUndefined();
  });

  test("Get pizza detail by name", () => {
    const pizza = getPizzaDetail("Spicy Sausage");
    expect(pizza).toBeDefined();
    expect(pizza?.name).toBe("Spicy Sausage");
  });
});
