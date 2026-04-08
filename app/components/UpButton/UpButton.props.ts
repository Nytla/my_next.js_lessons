import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

export interface UpButtonProps extends
Omit<DetailedHTMLProps<HTMLAttributes<HTMLButtonElement>, HTMLButtonElement>,
'onAnimationStart | onDragStart | onDragEnd | onDrag | ref'> {
    // children: ReactNode;
}