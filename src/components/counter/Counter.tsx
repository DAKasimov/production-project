import { useState } from "react"
import classes from "./Counter.module.scss"

export const Counter: React.FC = () => {
  const [count, setCount] = useState<number>(0)

  const handleCount: React.MouseEventHandler<HTMLButtonElement> = () => {
    setCount((prev) => prev + 1)
  }

  return (
    <div>
      <h1>{count}</h1>
      <button className={classes.btn} onClick={handleCount}>
        increment
      </button>
    </div>
  )
}
