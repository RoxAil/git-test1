import { test } from "@playwright/test";
import { create } from "domain";

const menu = [
  { name: "Margherita", price: 8 },
  { name: "Pepperoni", price: 10 },
  { name: "Hawaiian", price: 10 },
  { name: "Veggie", price: 9 }
];

let cashInRegister = 100;
const orderQueue: { id: number; pizza: any; status: string }[] = [];
let nextOrderId = 0;

//  * Add a utility function "addNewPizza" that takes a pizza object
//  * as a parameter and adds it to the menu.

//  @param {Object} pizzaObj - Obiectul care conține name și price
// function addNewPizza(pizzaObj) {
// 1. Adăugăm obiectul în array-ul menu
//   menu.push(pizzaObj);

function addNewPizza({ name, price }: { name: string; price: number }) {
  menu.push({ name, price });
}

//  * Write another utility function, placeOrder, that takes a pizza name parameter and:
//  * 1. finds that pizza object in the menu,
//  * 2. adds the income to the cashInRegister,
//  * 3. pushes a new "order object" to the orderQueue
//  *    (e.g. { pizza: selectedPizzaObjectFromStep1, status: "ordered" })
//  * 4. returns the new order object (just in case we need it later)

function placeOrder(pizzaName: string) {
  const selectedPizza = menu.find((pizzaObj) => pizzaObj.name === pizzaName);
  if (!selectedPizza) {
    console.error(`Pizza with name ${pizzaName} not found in the menu.`);
    return; //if we want to stop the function execution after throwing the error, we can add a return statement here.
  }
  cashInRegister += selectedPizza.price;
  const newOrder = {
    id: nextOrderId++,
    pizza: selectedPizza,
    status: "ordered"
  };
  orderQueue.push(newOrder);
  return newOrder;
}
/**function placeOrder(pizzaName) {
 * const selectedPizza = menu.find(pizzaObj=>pizzaObj.name===pizzaName); //find is a callback function
 * cashInRegister = cashInRegister + selectedPizza.price;
 *const newOrder = { pizza: selectedPizza, status: "ordered" };
 * orderQueue.push(newOrder);
 * return newOrder;
 * }
 */

//   * Write another utility function, completeOrder, that takes an orderId as a parameter
//  * finds the correct order in the orderQueue, and marks its status as "completed". For good measure,
//  * return the found order from the function.
//  *
//  * Note: you'll need to ensure that we're adding IDs to our orders when we create new orders. You can use a global `nextOrderId` variable and increment it every time a new order is created to simulate real IDs being managed for us by a database.

function completeOrder(orderId: number) {
  const correctOrder = orderQueue.find(
    (correctOrder) => correctOrder.id === orderId
  );
  if (correctOrder) {
    correctOrder.status = "completed";
    return correctOrder;
  } else {
    console.error(`Order with ID ${orderId} not found in the order queue.`);
  }
}
function findPizzaByName(pizzaName: string) {
  const selectedPizza = menu.find((pizza) => pizza.name === pizzaName);
  if (!selectedPizza) {
    console.error(`Pizza with name ${pizzaName} not found in the menu.`);
    return;
  }
  return selectedPizza;
}

//------------------------------------
test("Pizza App", () => {
  addNewPizza({ name: "Chicken Bacon Ranch", price: 12 });
  addNewPizza({ name: "BBQ Chicken", price: 12 });
  addNewPizza({ name: "Spicy Sausage", price: 11 });

  const order1 = placeOrder("BBQ Chicken");
  completeOrder(1);
  console.log(order1);
  console.log("Menu:", menu);

  console.log("Cash in register:", cashInRegister);
  console.log("Order queue:", orderQueue);

  const order2 = placeOrder("Mushroom");
  const order3 = placeOrder("Sausage");
  completeOrder(2);
  completeOrder(3);
});
