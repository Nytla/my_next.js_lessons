// 'use client'
// import React, { useState } from "react";
// import { Rating } from "./Rating/Rating";

export function helperStyles(style: any, param: any): string | undefined {
  if (param!==undefined) {
    return style.param;
  }
  return '';
}