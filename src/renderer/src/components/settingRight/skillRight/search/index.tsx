import { SearchOutlined } from '@ant-design/icons'
import styles from './index.module.less'
import { useState } from 'react'

interface ViewProps {
  onSearch?: (v: string) => void
  onChange?: (v: string) => void
  onClearAll?: () => void
  placeholder?: string; 
}

function Search(props: ViewProps) {
  const { onChange, onClearAll, onSearch, placeholder = '请输入' } = props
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

  const handleSearch = () => {
    onSearch?.(value);
  }

  return (
    <div className={styles['search-box']}>
      <span className={styles['search-box__icon']} onClick={handleSearch}>
        <SearchOutlined />
      </span>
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

export default Search
