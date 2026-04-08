import { JSX } from "react";
import { TagProps } from "./Tag.props";
import TagStyles from "./Tag.module.css";

export const Tag = ({children, size, color, href, className, ...props}: TagProps): JSX.Element => {

    const checkSize = (styles: any, size: string | undefined) => {
        switch(size) {
            case 'small':
                return styles.small;
            case 'medium':
                return styles.medium;
            default:
                return styles.small;
        }
    }

    const checkColor = (styles: any, color: string | undefined) => {
        switch(color) {
            case 'ghost':
                return styles.ghost;
            case 'red':
                return styles.red;
            case 'gray':
                return styles.gray;
            case 'green':
                return styles.green;
            default:
                return styles.primary;
        }
    }

    return (
        <div 
            className={`${TagStyles.tag} ${checkColor(TagStyles, color)} ${checkSize(TagStyles, size)}`}
            {...props}
        >
            { 
                href 
                    ? <a href={href}>{children}</a> 
                    : <>{children}</>
            }
        </div>
    );
}