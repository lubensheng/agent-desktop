import { SkillItem } from '@renderer/store/useSkillInfo'
import styles from './index.module.less'
import Card from '@renderer/components/card'
import commonStyles from "../../common.module.less";

interface ViewProps {
  skillItem: SkillItem
}

function SkillInfo(props: ViewProps) {
  const { skillItem } = props
  return (
    <Card>
      <div className={styles.item}>
        <div className={styles.avatar}>{skillItem.skillName.slice(0, 1)}</div>
        <div>
          <div className={commonStyles.title}>{skillItem.skillName}</div>
          <div className={commonStyles['title-desc']}>{skillItem.skillDesc}</div>
        </div>
      </div>
    </Card>
  )
}

export default SkillInfo
