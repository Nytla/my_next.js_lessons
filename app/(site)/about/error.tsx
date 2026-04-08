'use client';
import styles from "./about.module.css";

export default function Error({
    error,
    reset
}: { 
  error: Error,
  reset: () => void
 }) {
  return (
    <>
        <div className={styles.main}>
          <h1>Error About!</h1>
          <p>{JSON.stringify(error)}</p>
          <button onClick={ () => reset() }>Update</button>
        </div>
    </>
  );
};