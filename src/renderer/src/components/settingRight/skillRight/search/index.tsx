import styles from './index.module.less';

function Search() {
  return (
    <div className={styles['search-box']}>
      <span className={styles['search-box__icon']}>🔍</span>
      <input className={styles['search-box__input']} type="search" placeholder="搜索技能" />
      <button className={styles['search-box__clear']} aria-label="清除">
        ✕
      </button>
    </div>
  )
}

export default Search
