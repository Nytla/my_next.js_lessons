import { API } from "./urls";

// async function getMenu(firstCategory: number): Promise<MenuItem[]> {
// export async function getProdById(id: number) {
export async function getProdById(id: string | number): Promise<[] | null | undefined | any> {

console.log('ID=', id);
console.log('TYPE ID=', typeof id);

  try {

    if (typeof id==='string') {

      console.log('MENU_URL=', API.menu.findAll);

      const get_url = API.product.findAll;
      // const get_url = API.product.find;

      console.log('URL = ', get_url);

      // const result = await fetch(get_url);
      const result = await fetch(get_url, {
        method: 'GET',
        next: { revalidate: 15 },
      //   body: JSON.stringify({
      //     // id: 10
      //     name: "Grapes",
      //     price: 10
      //   }),
        headers: new Headers({ 'content-type': 'application/json'})
      });

      // console.log('RETURN_JSON', result.json())
      console.log('RETURN_OK', result.ok)

          if (!result.ok) {
            return null;
          } else {

// console.log('RESUlt=',result._Respance)
// console.log('RESUlt=',result.json());


            const res = await result.json();

            console.log('RESUlt=',res);

            return res.items;
          }
      } else {
console.log('TYPE=',typeof id)

        return undefined;
      }

    } catch (err) {
    // console.log('Result_error=', err);
    return null;
  }
}