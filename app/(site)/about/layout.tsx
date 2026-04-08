import styles from "./about.module.css";

export default function AboutLayout({
  children,
  one,
  two
}: Readonly<{
  children: React.ReactNode;
  one: React.ReactNode,
  two: React.ReactNode
}>) {
  return (
        <div className={styles.layout}>
          {children}
          {one}
          {two}
        </div>
  );
}