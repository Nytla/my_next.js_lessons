"use client";
import { ForwardedRef, forwardRef, JSX, useEffect } from "react";
import { UpButtonProps } from "./UpButton.props";
import UpButtonStyles from "./UpButton.module.css";
import { FaArrowCircleUp, FaIcons } from "react-icons/fa";
import { useScrollY } from "@/app/hooks/useScrollY";
import { motion, useAnimation } from "framer-motion";

export const UpButton =({className, ...props}: UpButtonProps): JSX.Element => {

    const controls = useAnimation();
    const getScrollY = useScrollY();

    useEffect(() => {
        controls.start({ opacity: getScrollY / document.body.scrollHeight });
    }, [controls, getScrollY]);
    
    const ScrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    };

    // Tag without motion
    return (
        <button
            // {
            //     getScrollY < 10
            //     ? 
            //         className={UpButtonStyles.upWrapper}
            //     :
            //          className={UpButtonStyles.hide}
            // }
            // {getScrollY<10 && className={`${UpButtonStyles.hide}`}}
            onClick={ScrollToTop}
            {...props}
        >
            <FaArrowCircleUp className={UpButtonStyles.upIcon} />
        </button>
    );

    // Tag with motion
/*
    return (
        <motion.button
            className={UpButtonStyles.upWrapper}
            onClick={ScrollToTop}
            animate={controls}
            initial={{opacity:0}}
            {...props}
        >
            <FaArrowCircleUp className={UpButtonStyles.upIcon} />
        </motion.button>
    );
*/
};