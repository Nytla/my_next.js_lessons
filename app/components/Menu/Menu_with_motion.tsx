'use client';
import { JSX, useEffect, useState } from "react";
import { MenuProps } from "./Menu.props";
import MenuStyles from "./Menu.module.css";
import { getMenuAll } from "@/api/menu";
import { apiShowError } from "@/api/errors";
import { notFound } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";

// export function Menu({href, className, ...props}: MenuProps): Promise<JSX.Element> {
export function Menu({href, className, ...props}: MenuProps): JSX.Element {

    // USE HOOKS
    const [api_menu, setApiMemu] = useState<any[] | null>(null);
    const [loading, setLoading] = useState(true);
    const pathName = usePathname();
    
    // Set vatiants for parent 
    const parentVariants = {
        visible: {
            transition: {
                when: 'beforeChildren',
                staggerChildren: 0.1
            },
            Width: '100%'
        },
        hidden: { Width: '100%' }
    };

    // HOOK - UseEffect - Get menu
    useEffect(() => {
        getMenuAll().then(data => {
            setApiMemu(data);
            setLoading(false);
        });
    }, []);

    // Loading before menu load
    if (loading) {        
        return (
            <div>
                <h3 className={MenuStyles.center}>
                    <strong>Loading....</strong>
                </h3>
            </div>
        );
    }

    // Check  
    if (api_menu===null) {
        // My Error Method
        return (
            <div>
                <h3>
                    <strong>{apiShowError(500)}</strong>
                </h3>
            </div>
        );
    } else if (api_menu===undefined) {
        // Next.js function method
        // notFound();
        
        //My Method
        return (
            <div>
                <h3>
                    <strong>{apiShowError(501)}</strong>
                </h3>
            </div>
        );
    } else {
        // Check path and set class active
        const isActiveUrlCheck = function(item_url:string) {
            if (pathName===item_url) {
                return MenuStyles.item+' '+MenuStyles.active;
            } else {
                return MenuStyles.item;
            }
        }

        return (
            <div className={MenuStyles.element} {...props}>
                <motion.div 
                    layout={true}
                    initial={'visible'}
                    animate={'visible'}
                    variants={parentVariants}
                >
                    {api_menu.map((item: any) => (
                        // <a key={item.id} className={`${MenuStyles.item} ${pathName === item.url ? MenuStyles.active : ''}`} href={item.url}>{item.title}</a>
                        <Link href={item.url} key={item.id} className={isActiveUrlCheck(item.url)}>
                            {item.title}
                        </Link>
                    ))}
                </motion.div>
            </div>
        );
    }
}