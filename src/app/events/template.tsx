import styles from "@/components/events/events.module.css";

// A template remounts on every navigation, which gives a soft page transition.
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className={styles.transition}>{children}</div>;
}
