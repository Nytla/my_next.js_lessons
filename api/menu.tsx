import { API } from "./urls";

export async function getMenuAll() {
  try {
    const res = await fetch(API.menu.findAll, {
      method: 'GET',
      headers: new Headers({ 'content-type': 'application/json'})
    });

    // Ckeck status ok
    if (res.ok) {
      const result = await res.json();
      return result.items;
    }

  } catch (err) {
    return null;
  }
}

// async function getMenu(firstCategory: number): Promise<MenuItem[]> {
// async function getMenu(firstCategory: number): Promise<[]> {
export async function getMenu(firstCategory: number) {

// console.log(API.menu.findAll);
/*
  try {
    const result = await fetch(API.menu.findAll, {
      method: 'POST',
      // method: 'GET',
      body: JSON.stringify({
        // firstCategory
        name: "Grapes",
        price: 10
      }),
      headers: new Headers({ 'content-type': 'application/json'})
    });
    return result.json();
  } catch (err) {
    // console.log('Result_error=', err);
    return null;
  }
*/
}
