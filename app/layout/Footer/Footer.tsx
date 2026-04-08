import { JSX } from "react";
import { FooterProps } from "./Footer.props";
// import SidebarStyles from "./Sidebar.module.css";

export const Footer = ({children, ...props}: FooterProps): JSX.Element => {
    return (
        <div
            {...props}
        >
            {children}
        </div>
    );
}