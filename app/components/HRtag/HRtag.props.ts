import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

export interface HRtagProps extends DetailedHTMLProps<HTMLAttributes<HTMLHRElement>, HTMLHRElement> {
    className?: string;
}