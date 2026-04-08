import { create } from "domain";

export const API = {

    menu: {
        findAll: process.env.NEXT_PUBLIC_LOCAL + '/json/menu.json'
    },

    category: {
        findAll: process.env.NEXT_PUBLIC_LOCAL + '/json/category.json'
    },

    product: {
        findAll: process.env.NEXT_PUBLIC_LOCAL + '/json/product.json'
    }
}