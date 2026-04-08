'use client';
import { JSX, useRef, useState } from "react";
import { ReviewFormProps } from "./ReviewForm.props";
import ReviewFormStyles from "./ReviewForm.module.css";
import { Input } from "../Input/Input";
import { Htag } from "../Htag/Htag";
import { Rating } from "../Rating/Rating";
import { Textarea } from "../Textarea/Textarea";
import { Button } from "../Button/Button";
import { IReviewForm, IReviewSendResponce } from "./ReviewForm.interface";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
// import { error } from "console";

export const ReviewForm = ({productId, className, ...props}: ReviewFormProps): JSX.Element => {
    const { register, control, handleSubmit, formState: { errors }, reset, clearErrors } = useForm<IReviewForm>();
    const [isSuccess, setIsSuccess] = useState<boolean>(false);
    const [error, setError] = useState<string | undefined | unknown>();
    const formRef = useRef<HTMLFormElement>(null);
    const scrollToForm = () => {
        setIsSuccess(true);
        formRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'end'
        })
    };

    const onSubmFunc = async (formData: IReviewForm) => {
        // Check rating
        if (formData.rating===undefined) {
            formData.rating = 0;
        } else {
            formData.rating += 1;
        }

        console.log('_Submit_Data', formData);

        try {
            // Send our formData
            const { data } = await axios.post<IReviewSendResponce>('/test_url', {...formData, productId});
            
            // Check message
            if (data.message) {
                setIsSuccess(true);
                // Clear our form
                reset();  
            } else {
                setError('Form not send! Please again laiter.');
            }
        } catch (e) {
            setError(e);
        }
        
    };

    return (
       <div>
        <a href="#formRewiew" onClick={() => { scrollToForm() }}>
            <Button status="ghost" arrow="right">Form Open</Button>
        </a>
        
        <form onSubmit={handleSubmit(onSubmFunc)} ref={formRef}>
            <div className={ReviewFormStyles.ReviewFormWrapper}>
                <div 
                    className={ReviewFormStyles.ReviewForm}
                    {...props}
                >
                    <Htag tag="h4">Order Review Form</Htag> 
                    
                    <Controller
                        control={control}
                        name="rating"
                        rules={{ required: { value: true, message: "Rating is empty!" } }}
                        render={({ field }) => (
                            <Rating 
                                isEditable 
                                rating={field.value} 
                                setRating={field.onChange} 
                                ref={field.ref} 
                                error={errors.rating}
                            />
                        )}
                    />
                    <div>
                        <Input 
                            type="text" 
                            {...register("review_name", { required: { value: true, message: "Name is required!" } })} 
                            placeholder="Name"
                            error={errors.review_name}
                            aria-invalid={errors.review_name ? true : false}
                         />
                    </div>
                    <div>
                        <Input 
                            type="text" 
                            {...register("review_title", { required: { value: true, message: "Title is required!" }})} 
                            placeholder="Title" 
                            error={errors.review_title}
                            aria-invalid={errors.review_title ? true : false}
                        />
                    </div>
                    <div>
                        <Textarea 
                            {...register("review_description", {required: { value: true, message: "Description is required!" }})} 
                            placeholder="Review description" 
                            rows={5} 
                            error={errors.review_description}
                            aria-invalid={errors.review_description ? true : false}
                        />
                    </div>
                    <div>
                        <Button type="submit" name="review_submit" status="primary" onClick={() => {console.log('CleAReRRORS=', clearErrors())}}>Submit Form</Button>
                    </div>
                </div>
                <div>
                    
                    <>{error && <div className={ReviewFormStyles.fail}>Your review send fail!</div>}
                    {isSuccess && <div className={ReviewFormStyles.success} role="alert">Your review send success!</div>}</>
                </div>
            </div>
        </form>
    </div>    
    );
}