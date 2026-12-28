import commonStyles from '../common.module.less'
import Search from './search'
import styles from './index.module.less';

function SkillRight() {
  return (
    <div>
      <div className={styles['header-right-container']}>
        <div>
          <div className={commonStyles.title}>Skills</div>
          <div className={commonStyles['title-desc']}>管理可复用的skill， 可以应用在对话流程中</div>
        </div>
        <div style={{ display: 'flex' }}>
          <Search />
          <div>导入skill</div>
        </div>
      </div>
    </div>
  )
}

export default SkillRight
