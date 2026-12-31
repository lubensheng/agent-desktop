import styles from './index.module.less'
import selectIcon from '../../assets/appIcon/select-more-light.svg'
import { Checkbox, ConfigProvider, Tooltip, theme as antdTheme } from 'antd'
import { globalTokenDark, globalTokenLight, tabsDark, tabsLight } from '../rightContent/constants'
import { useTheme } from '@renderer/themeContext'
import useAgentList from '@renderer/store/useAgentList'
import useConversation from '@renderer/store/conversation'

function AgentSelect() {
  const agentList = useAgentList((s) => s.agentList)
  const currentSelectAgent = useAgentList((s) => s.currentSelectAgent)
  const setCurrentSelectAgent = useAgentList((s) => s.setCurrentSelectAgent)
  const theme = useTheme()
  const currentId = useConversation((s) => s.currentId)
  return (
    <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
      {currentSelectAgent ? (
        <div className={styles['is-selected']}>{currentSelectAgent?.agentName}</div>
      ) : (
        <div className={styles.placeholder}>请选择agent</div>
      )}

      <Tooltip
        placement="left"
        trigger="click"
        title={
          <div>
            <ConfigProvider
              theme={{
                algorithm:
                  theme.theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
                token: {
                  ...(theme.theme === 'dark' ? globalTokenDark : globalTokenLight),
                  colorBorderSecondary:
                    theme.theme === 'dark' ? 'rgba(255,255,255,0.08)' : '#EFF1F4'
                },
                components: { Tabs: theme.theme === 'dark' ? tabsDark : tabsLight }
              }}
            >
              <Checkbox.Group
                disabled={!!currentId}
                onChange={(e) => {
                  if (!e.length) {
                    setCurrentSelectAgent(null)
                    return
                  }
                  const agentInfo = agentList.find((item) => {
                    return item.agentName === e[e.length - 1]
                  })
                  setCurrentSelectAgent({
                    agentName: e[e.length - 1] as string,
                    agentType: agentInfo!.agentType
                  })
                }}
                value={[currentSelectAgent?.agentName]}
              >
                {agentList.map((item) => {
                  return (
                    <Checkbox key={item.agentName} value={item.agentName}>
                      <div
                        style={{
                          overflow: 'hidden',
                          whiteSpace: 'nowrap',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {item.agentName}
                      </div>
                    </Checkbox>
                  )
                })}
              </Checkbox.Group>
            </ConfigProvider>
          </div>
        }
      >
        <div style={{ cursor: 'pointer', width: '16px', height: '16px' }}>
          <img
            src={selectIcon}
            style={{ width: '16px', height: '16px', transform: 'translateY(-1px)' }}
          />
        </div>
      </Tooltip>
    </div>
  )
}

export default AgentSelect
