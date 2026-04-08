import { JSX } from "react";
import { SidebarProps } from "./Sidebar.props";
// import SidebarStyles from "./Sidebar.module.css";

export const Sidebar = ({children, ...props}: SidebarProps): JSX.Element => {
    return (
        <div
            {...props}
        >
            {children}
        </div>
    );
}