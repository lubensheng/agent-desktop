import { SettingType } from '@renderer/pages/type'
import styles from './index.module.less'
import McpRight from './mcpRight'
import { ReactNode } from 'react'
import SkillRight from './skillRight'
interface ViewProps {
  currentSetType: SettingType
}
function SettingRight(props: ViewProps) {
  const { currentSetType } = props
  const renderMap: Record<SettingType, ReactNode> = {
    mcp: <McpRight />,
    skill: <SkillRight />
  }
  return (
    <div className={styles['right-content-container']}>
      {renderMap[currentSetType]}
    </div>
  )
}

export default SettingRight
