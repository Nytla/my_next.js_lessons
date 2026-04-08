'use client'
import { JSX, useEffect, useState } from 'react'
import styles from './Tag/Tag.module.css'
import { motion, useAnimation, useMotionValue, useReducedMotion } from "framer-motion";

export default function Button_client_motion(): JSX.Element {
    const [counter, setCounter] = useState(0);
    const scale = useMotionValue(1);
    const shouldReduceMotion = useReducedMotion();
    
// console.log('shouldReduceMotion_',shouldReduceMotion);

    // Whe component create
    useEffect(() => {
        // scale.onChange(s => console.log(s))
        scale.on("change", () => {
            console.log(scale)
        }); 
    }, []);

    return (
        <div style={{marginLeft:30}}>
            <motion.button 
                style={{scale}}
                whileHover={{ scale: !shouldReduceMotion ? 1.15 : 1 }}
                className={styles.tag} 
                onClick={() => setCounter(counter + 1) }
            >Button Client Motion</motion.button>
            <div className={styles.tag}>{counter}</div>
        </div>
    );
}