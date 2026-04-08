import { ForwardedRef, forwardRef, JSX } from "react";
import { InputProps } from "./Input.props";
import InputStyles from "./Input.module.css";

// export const Input = ({className, ...props}: InputProps): JSX.Element => {
export const Input = forwardRef(
    ({className, error, ...props}: InputProps, ref: ForwardedRef<HTMLInputElement>): JSX.Element => {
    return (
        <>
            <input 
            ref={ref}
            className={`${InputStyles.input} ${InputStyles.error} `}
            {...props}
        />
            {error && <div className={InputStyles.errorMessage}>{error?.message}</div>}
        </>
    );
});