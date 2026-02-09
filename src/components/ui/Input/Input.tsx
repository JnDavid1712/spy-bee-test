import { useProjectStore } from "@/src/useProjectStore";
import { SearchIcon } from "../icons/SearchIcon";
import { useState, useEffect } from "react";
import styles from "./Input.module.css";

export function Input() {
  const setSearchQuery = useProjectStore((state) => state.setSearchQuery);
  const [value, setValue] = useState("");

  useEffect(() => {
    const handler = setTimeout(() => {
      setSearchQuery(value);
    }, 300);
    return () => clearTimeout(handler);
  }, [value, setSearchQuery]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value);
  };

  return (
    <div className={styles.inputContainer}>
      <input 
        value={value} 
        onChange={handleChange}
        className={styles.input} 
        type="text" 
        placeholder="Buscar" 
      />
      <SearchIcon className={styles.icon} />
    </div>
  );
}