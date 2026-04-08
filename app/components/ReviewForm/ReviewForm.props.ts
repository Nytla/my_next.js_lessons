import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";

export interface ReviewFormProps extends DetailedHTMLProps<HTMLAttributes<HTMLDivElement>,HTMLDivElement> {
    className?: string;
    productId: string
}