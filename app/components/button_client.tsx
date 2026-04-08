'use client'
import { useEffect, useState } from 'react'
import styles from './Tag/Tag.module.css'


export default function Button_client() {
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        // console.log('Init use Effect');
    }, []);

    return (
        <>
            <button className={styles.tag} onClick={() => setCounter(counter + 1) }>Client Button</button>
            <div className={styles.tag}>{counter}</div>
        </>
    );
}