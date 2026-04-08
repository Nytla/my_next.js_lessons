import { JSX } from "react";
import { ButtonProps } from "./Button.props";
import ButtonStyles from "./Button.module.css";

export const Button = ({children, status, arrow = 'none', ...props}: ButtonProps): JSX.Element => {

    const checkStatus = (styles: any, status: string) => {
        if (status=='primary') {
            return styles.primary;
        } else {
            return styles.ghost;
        }
    }

    const checkArrow = (styles: any, arrow: string) => {
        if (arrow=='right') {
            return styles.right;
        } else if (arrow=='down') {
            return styles.down;
        }
    }

    return (
        <button
            className={`${ButtonStyles.button} ${checkStatus(ButtonStyles, status)}`}
            {...props}
        >
            {children}
            {arrow !== 'none' && <span className={`${ButtonStyles.arrow} ${checkArrow(ButtonStyles, arrow)}`}>
                <img src="/right-arrow-svgrepo-com.svg" height={10} width={10} />
            </span>}
        </button>
    );
}