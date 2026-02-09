import { Button } from "@/src/components/ui/Button/Button";
import { Input } from "@/src/components/ui/Input/Input";
import styles from './ProjectToolbar.module.css'

export function ProjectToolbar () {
  return (
    <div className={styles.toolbar}> 
        <Input/>
        <Button/>
    </div>
  )
}
