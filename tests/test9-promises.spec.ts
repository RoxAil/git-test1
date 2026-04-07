import { test, expect } from "@playwright/test";
//solution 1
export const fetchLukeSkywalker = async (): Promise<LukeSkywalker> => {
  const data = await fetch("https://swapi.dev/api/people/1").then((res) => {
    //solution 2: const data: LukeSkyWalker = await fetch("https://swapi.dev/api/people/1").then((res) => {
    return res.json();
  });
  // solution 3: cast the data to LukeSkywalker: return data as LukeSkyWalker;
  return data;
};

//solution 3:
// const fetchLukeSkyWalker = async () => {
//   const response = await fetch("https://swapi.dev/api/people/1/");
//   const data = await response.json();
//   return data as LukeSkywalker; // Type assertion to ensure the returned data matches the LukeSkywalker interface
// }

interface LukeSkywalker {
  name: string;
  height: string;
  mass: string;
  hair_color: string;
  skin_color: string;
  eye_color: string;
  birth_year: string;
  gender: string;
}

test("Fetch Luke Skywalker", async () => {
  const luke = await fetchLukeSkywalker();
  //expect(luke.name).toBe("Luke Skywalker");
  console.log(luke);
});
