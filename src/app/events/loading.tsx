import styles from "@/components/events/events.module.css";

export default function Loading() {
  return (
    <div className={styles.loading} role="status">
      <span aria-hidden="true" />
      Loading events…
    </div>
  );
}
