import styles from './Hexagon.module.css';

interface HexagonProps {
  content: string | React.ReactNode;
  backgroundColor: string;
  className?: string;
  zIndex?: number;
}

export function Hexagon({ content, backgroundColor, className = "", zIndex }: HexagonProps) {
  return (
    <div 
      className={`${styles.hexagon} ${className}`} 
      style={{
        backgroundColor: backgroundColor,
        zIndex: zIndex
      }}
    >
      <div className={styles.content}>
        {content}
      </div>
    </div>
  );
}