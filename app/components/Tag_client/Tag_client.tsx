'use client'
import { JSX, useState, useEffect, KeyboardEvent } from "react";
import { Tag_clientProps } from "./Tag_client.props";
import TagStyles from "./Tag_client.module.css";

export const Tag_client = ({children, size, color, href, className, ...props}: Tag_clientProps): JSX.Element => {

    const [counter, setCounter] = useState(0);

    // useEffect(() => {
    //     console.log('Init use Effect from Tag_client!');
    // }, []);
    
    // useEffect(() => {
    //     console.log('Init use Effect from Tag_client when change counter!');
    // }, [counter]);
 
/*
    // Run every time when counter render
    useEffect(() => {
        console.log('Counter ', counter);
        return function cleanUp() {
            console.log('Unmount');
        };
    });

    // Run once time when counter load
    useEffect(() => {
        console.log('Mounted');
    },[]);
*/
    
    const checkSize = (styles: any, size: string | undefined) => {
        switch(size) {
            case 'small':
                return styles.small;
            case 'medium':
                return styles.medium;
            default:
                return styles.small;
        }
    }

    const checkColor = (styles: any, color: string | undefined) => {
        switch(color) {
            case 'ghost':
                return styles.ghost;
            case 'red':
                return styles.red;
            case 'gray':
                return styles.gray;
            case 'green':
                return styles.green;
            default:
                return styles.primary;
        }
    }

    const handleSpace = (i: number, e: KeyboardEvent<HTMLDivElement>) => {
        if (e.code=='Space') {
            setCounter(i);
        }
    }

    return (
        <div 
            className={`${TagStyles.tag} ${checkColor(TagStyles, color)} ${checkSize(TagStyles, size)}`}
            onClick={() => setCounter(counter + 1)}
            onKeyDown={(e: KeyboardEvent<HTMLDivElement>) => handleSpace(counter+1, e)}
            {...props}
        >
            { 
                href 
                    ? <a href={href}>{children} [ {counter}]</a> 
                    : <>{children}</>
            }
        </div>
    );
}