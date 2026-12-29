import { SkillItem } from '@renderer/store/useSkillInfo'
import styles from './index.module.less'
import Card from '@renderer/components/card'

interface ViewProps {
  skillItem: SkillItem
}

function SkillInfo(props: ViewProps) {
  const { skillItem } = props
  return (
    <Card>
      <div className={styles.item}>
        <div>{skillItem.skillName.slice(0, 1)}</div>
        <div>
          <div>{skillItem.skillName}</div>
          <div>{skillItem.skillDesc}</div>
        </div>
      </div>
    </Card>
  )
}

export default SkillInfo
