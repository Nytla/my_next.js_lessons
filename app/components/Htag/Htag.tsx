import { JSX } from "react";
import { HtagProps } from "./Htag.props";
import HtagStyles from "./Htag.module.css";

// console.log(12321);
// console.log(styles);
// console.log(styles.h1);

export const Htag = ({tag, className, children, ...props}: HtagProps): JSX.Element => {
    switch(tag){
        case "h1":
            return <h1 className={HtagStyles.h1}>{children}</h1>;
        case "h2":
            return <h2 className={HtagStyles.h2}>{children}</h2>;
        case "h3":
            return <h3 className={HtagStyles.h3}>{children}</h3>;
        case "h4":
            return <h4 className={HtagStyles.h4} {...props}>{children}</h4>;
        default: 
            return <></>;
    }
}