import { JSX } from "react";
import { ButtonIconProps } from "./ButtonIcon.props";
import ButtonStyles from "./ButtonIcon.module.css";
import { FaIcons, FaHdd } from "react-icons/fa";

export const ButtonIcon = ({ status, icon, ...props }: ButtonIconProps): JSX.Element => {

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
            id="button"
            aria-label="Кнопка"
            aria-labelledby="button button_hdd"
            role="Пока обычная кнопка"
            {...props}
        >
            <FaHdd id="button_hdd" aria-label="HDD"/>
        </button>
    );
}