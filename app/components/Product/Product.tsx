import { JSX } from "react";
import { MenuProps } from "./Product.props";
import MenuStyles from "./Menu.module.css";
import { getMenu } from "@/api/menu";
import { apiShowError } from "@/api/errors";
import { notFound } from "next/navigation";

export async function Product({href, className, ...props}: MenuProps): Promise<JSX.Element> {

    // Get Menu
    const api_menu = await getMenu(0);

// console.log('GETMENU=', api_menu);

    if (!api_menu) {
        
        // Next.js function method
        notFound();
        
        // My Method
        // return (
        //     <div>
        //         <h3>
        //             <strong>{apiShowError(500)}</strong>
        //         </h3>
        //     </div>
        // );
    } else {
        return (
            <div 
                className={`${MenuStyles.element}`}
                {...props}
            >
                <a href={'/'+`{JSON.stringify(api_menu.name)}`}>{JSON.stringify(api_menu.id)} / price {JSON.stringify(api_menu.price)}</a>
            </div>
        );
    }
}