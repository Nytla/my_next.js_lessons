import { ForwardedRef, forwardRef, JSX } from "react";
import { TextareaProps } from "./Textarea.props";
import TextareaStyles from "./Textarea.module.css";

// export const Textarea = ({className, ...props}: TextareaProps): JSX.Element => {
//     return (
//         <textarea 
//             className={`${TextareaStyles.textarea}`}
//             {...props}
//         />
//     );
// }

export const Textarea = forwardRef(
    ({className, error, ...props}: TextareaProps, ref: ForwardedRef<HTMLTextAreaElement>): JSX.Element => {
        return (
            <>
                <textarea 
                    ref={ref}
                    className={`${TextareaStyles.textarea} ${TextareaStyles.error}`}
                    {...props}
                />
                {error && <div className={TextareaStyles.errorMessage}>{error?.message}</div>}
            </>
        );
    }
);