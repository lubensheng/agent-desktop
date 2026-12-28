import { LeftCircleOutlined } from '@ant-design/icons'
import usePageRoute from '@renderer/store/pageRoute'
import styles from './index.module.less'
import { SettingType } from '@renderer/pages/type'
import classNames from 'classnames'

interface ViewProps {
  currentSetType: SettingType
  changeCurrentSetType: (type: SettingType) => void
}

function SettingLeftContent(props: ViewProps) {
  const { changeCurrentSetType, currentSetType } = props
  console.log(changeCurrentSetType)
  console.log(currentSetType)
  const setCurrentPageRoute = usePageRoute((s) => s.setCurrentPageRoute)
  const switchPage = () => {
    setCurrentPageRoute('conversation')
  }
  return (
    <div className={styles['setting-left-container']}>
      <div className={styles['setting-bar-container']}>
        <button
          className={classNames(
            styles['menu-item'],
            currentSetType === 'skill' ? styles['menu-item-active'] : styles['menu-item-unactive']
          )}
          onClick={() => {
            changeCurrentSetType('skill');
          }}
        >
          Skills
        </button>
        <button
          className={classNames(
            styles['menu-item'],
            currentSetType === 'mcp' ? styles['menu-item-active'] : styles['menu-item-unactive']
          )}
          onClick={() => {
            changeCurrentSetType('mcp');
          }}
        >
          Mcp集成
        </button>
      </div>
      <div
        className={styles['return-conversation']}
        style={{ justifyContent: 'initial' }}
        onClick={switchPage}
      >
        <div>
          <LeftCircleOutlined style={{ width: '24px', height: '24px', verticalAlign: 'bottom' }} />
        </div>
        <span>返回聊天</span>
      </div>
    </div>
  )
}

export default SettingLeftContent
