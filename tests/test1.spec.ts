import { expect, test } from "@playwright/test";

// Definirea semnăturilor (Overloads)
function add(a: string, b: string): string;
function add(a: number, b: number): number;

// Implementarea propriu-zisă
function add(a: any, b: any) {
  if (typeof a === "string" && typeof b === "string") return a + b;
  return a + b;
}

const res1 = add(5, 5); // TypeScript știe că res1 este number
const res2 = add("Hi ", "!"); // TypeScript știe că res2 este string

console.log(res1); // 10
console.log(res2); // "Hi !"
