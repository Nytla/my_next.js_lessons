'use client';
import React, { useEffect, useState } from 'react';
import styles from "./two.module.css";

// const DelayedContent = () => {
export default function Two() {
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Set a timer to update the state after 3000 milliseconds (3 seconds)
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 3000);

    // Cleanup function to clear the timer if the component unmounts
    return () => clearTimeout(timer);
  }, []); // Empty dependency array ensures this runs once after initial render

  return (
    <div>
      {!showContent ? (
        <p className={styles.main}>Please wait, content is loading...</p>
      ) : (
        <div className={styles.main}>
          <h1>Welcome!</h1>
          <p>This content appeared after 3 seconds.</p>
        </div>
      )}
    </div>
  );
};