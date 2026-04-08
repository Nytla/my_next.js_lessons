'use client'
import { JSX, useEffect, useState, KeyboardEvent, forwardRef, ForwardedRef } from "react";
import { RatingProps } from "./Rating.props";
import RatingStyles from "./Rating.module.css";
import { FaStar } from "react-icons/fa";
import { IconType } from "react-icons/lib";
import { helperStyles } from "@/app/helpers/heplerStyles";

export const Rating = forwardRef(
    ({isEditable=false, rating, setRating, className, error, ...props}: RatingProps, ref: ForwardedRef<HTMLDivElement>): JSX.Element => {

        const [ratingArray, setRatingArray] = useState<JSX.Element[]>(new Array(5).fill(<></>));

        useEffect(() => {
            constructRating(rating);
        }, [rating]);

        const constructRating = (currentRating: number) => {
            const updateArray = ratingArray.map((r: JSX.Element, i: number) => {
                return (
                    <FaStar 
                        className={i < currentRating ? RatingStyles.filled : ''}
                        color={i <= rating ? "#ffc107" : "#e4e5e9"}
                        onMouseEnter={() => changeDisplay(i+1)}
                        onMouseLeave={() => changeDisplay(rating)}
                        onClick={() => elClick(i)}
                        tabIndex={isEditable ? 0 : -1}
                        onKeyDown={(e: KeyboardEvent<SVGElement>) => isEditable && hanleSpace(i, e)}
                    />
                );
            });
            setRatingArray(updateArray);
        };

        const changeDisplay = (i: number) => {
            if(!isEditable) {
                return;
            }
            constructRating(i);
        }

        const elClick = (i: number) => {
            if(!isEditable || !setRating) {
                return;
            }
            setRating(i);
        }

        const hanleSpace = (i: number, e: KeyboardEvent<SVGElement>) => {

// console.log('e.code=',e.code);

            if (e.code!=='Space' || !setRating) {
                return;
            }
            setRating(i);
        }

        return (
            <div 
                className={helperStyles(RatingStyles.error, error)} 
                aria-label="Рейтинг"
                ref={ref}
                {...props}
            >
                {ratingArray.map((r, i) => (
                    <span 
                        className={RatingStyles.filled} key={i}
                        aria-invalid={error ? true : false}
                        role="Rating"
                        aria-label="Chose your rating"
                        aria-valuenow={rating}
                        aria-valuemin={1}
                        aria-valuemax={5}
                    >
                        {r}
                    </span>
                ))}
                {error && <div role="alert" className={RatingStyles.errorMessage}>{error?.message}</div>}
            </div>
        );
    }
);