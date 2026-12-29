import styles from './index.module.less'
import { useState } from 'react'

interface ViewProps {
  onChange?: (v: string) => void
  onClearAll?: () => void
  placeholder?: string; 
}

function Input(props: ViewProps) {
  const { onChange, onClearAll, placeholder = '请输入' } = props
  const [value, setValue] = useState<string>('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    const value = e.target.value;
    setValue(value)
    onChange?.(value)
  }

  const handleClear = () => {
    setValue('');
    onClearAll?.();
  }

  return (
    <div className={styles['search-box']}>
      <input
        value={value}
        className={styles['search-box__input']}
        type="search"
        placeholder={placeholder}
        onChange={handleChange}
      />
      <button className={styles['search-box__clear']} aria-label="清除" onClick={handleClear}>
        ✕
      </button>
    </div>
  )
}

export default Input;
