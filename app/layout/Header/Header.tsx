import { JSX } from "react";
import { HeaderProps } from "./Header.props";
import HeaderStyles from "./Header.module.css";

export const Header = ({children, ...props}: HeaderProps): JSX.Element => {
    return (
        <div
            {...props}
        >
            {children}
        </div>
    );
}