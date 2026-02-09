import styles from "./Badge.module.css";

interface BadgeProps {
  text: string;
  badgeColor: string;
  textColor: string;
}

export function Badge({ text, badgeColor, textColor }: BadgeProps) {
  return (
    <div
      className={styles.badge}
      style={{
        backgroundColor: badgeColor,
        color: textColor
      }}
    >
      {text}
    </div>
  )
}
