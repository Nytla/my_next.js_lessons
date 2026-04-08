import { JSX } from "react";
import { HRtagProps } from "./HRtag.props";
import HRtagStyles from "./HRtag.module.css";

export const HRtag = ({className, ...props}: HRtagProps): JSX.Element => {
    return (
        <hr 
            className={HRtagStyles.hr} 
            {...props} 
        />
    );
}