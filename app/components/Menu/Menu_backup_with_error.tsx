'use client';
import { JSX } from "react";
import { MenuProps } from "./Menu.props";
import MenuStyles from "./Menu.module.css";
import { getMenuAll } from "@/api/menu";
import { apiShowError } from "@/api/errors";
import { notFound } from "next/navigation";
// import { usePathname } from 'next/navigation';

export async function Menu({href, className, ...props}: MenuProps): Promise<JSX.Element> {

    // Get Menu
    const api_menu = await getMenuAll();
    
    // const pathname = usePathname();

// console.log('PATH=',pathname);

    // Check  
    if (!api_menu) {
        
        // Next.js function method
        // notFound();
        
        // My Method
        return (
            <div>
                <h3>
                    <strong>{apiShowError(500)}</strong>
                </h3>
            </div>
        );
    } else {
        const isActive = function(item_url:string) {
        //     if (pathname === item_url) {
        //         return MenuStyles.active;
        //     } else {
        //         return '';
        //     }
        }

        return (
            <div 
                className={MenuStyles.element}
                {...props}
            >
                {api_menu.map((item: any) => (
                    // {isActive = pathname === item.url}
                    <a key={item.id} className={` ${MenuStyles.item} ${isActive(item.url)} `} href={item.url}>{item.title}</a>
                ))}
            </div>
        );
    }
}