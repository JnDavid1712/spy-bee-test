import styles from "./Pagination.module.css";

export const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange 
}: {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) => {
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  if (totalPages <= 1) return null; 

  return (
    <div className={styles.paginationWrapper}>
      <button 
        className={styles.navButton}
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        &lt;
      </button>

      <div className={styles.numbersContainer}>
        {pageNumbers.map((number) => (
          <button
            key={number}
            className={`${styles.numberButton} ${currentPage === number ? styles.active : ''}`}
            onClick={() => onPageChange(number)}
          >
            {number}
          </button>
        ))}
      </div>

      <button 
        className={styles.navButton}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        &gt;
      </button>
    </div>
  );
};