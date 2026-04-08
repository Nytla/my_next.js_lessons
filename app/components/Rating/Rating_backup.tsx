'use client'
import { JSX, useEffect, useState } from "react";
import { RatingProps } from "./Rating.props";
import RatingStyles from "./Rating.module.css";
import { FaStar } from "react-icons/fa";
import { createServerParamsForServerSegment } from "next/dist/server/app-render/entry-base";

export const Rating = ({isEditable=false, rating, setRating, className, ...props}: RatingProps): JSX.Element => {
/*
    const [ratingArray, setRatingArray] = useState<JSX.Element[]>(new Array(5).fill(<></>));

    useEffect(() => {
        constructRating(rating);
    }, [rating]);

    const constructRating = (currentRating: number) => {
        const updateArray = ratingArray.map((r: JSX.Element, i: number) => {
            return (
                <FaStar />
            );
        });
        setRatingArray(updateArray);
    };

    return (
        <div {...props}>
            <img />
        </div>
    );
*/
    const [ratingArray, setRatingArray] = useState(null);

    return (
        <>
        {[...Array(5)].map((star, index) => {
            const currentRating = index + 1;
            return (
                <>
                    
                    <label>
                        <input type="radio" name="rate"
                            className={RatingStyles.none}
                            value={currentRating}
                            onClick={() => { setRatingArray(star)}}
                        />
                        <FaStar size={50} />
                    </label>
                    
                </>
            )
        })}
        </>
    );
}