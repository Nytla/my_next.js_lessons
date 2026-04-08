import { JSX } from "react";
import { PtagProps } from "./Ptag.props";
import PtagStyles from "./Ptag.module.css";

export const Ptag = ({children, size, ...props}: PtagProps): JSX.Element => {

    const checkStatus = (styles: any, size: string | undefined) => {
        switch(size) {
            case 'small':
                return styles.small;
            case 'medium':
                return styles.medium;
            case 'big':
                return styles.big;
            default:
                return styles.small;
        }
    }

    return (
        <p 
            className={`${checkStatus(PtagStyles, size)}`}
            {...props}
        >
            {children}
        </p>
    );
}