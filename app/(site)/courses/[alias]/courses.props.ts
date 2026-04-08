import { ButtonHTMLAttributes, DetailedHTMLProps, ReactNode } from "react";

export interface CourseProps extends DetailedHTMLProps<ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement> {
    children: ReactNode;
}