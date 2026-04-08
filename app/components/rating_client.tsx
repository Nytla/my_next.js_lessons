'use client'
import React, { useState } from "react";
import { Rating } from "./Rating/Rating";

export function Rating_client() {

  // Rating count
  const [rating, setRating] = useState<number>(1);

  // Return component
  return ( 
    <Rating rating={rating} isEditable setRating={setRating} />
  );
}