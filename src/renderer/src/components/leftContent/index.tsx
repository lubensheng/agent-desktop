import { ConfigProvider, Menu } from 'antd'
import startNewConversation from '../../assets/appIcon/startNewConversation.svg'
import './index.css'
import '../commombtnStyles.css'
import { EditOutlined, UserOutlined } from '@ant-design/icons'
import { useTheme } from '@renderer/themeContext'
import useUserInfo from '@renderer/store/userInfo'
import useConversation from '@renderer/store/conversation'
import usePageRoute from '@renderer/store/pageRoute'
import classNames from 'classnames'

function LeftContent() {
  const theme = useTheme()
  const userInfo = useUserInfo((s) => s.userInfo)
  const allConversations = useConversation((s) => s.conversationList)
  const setCurrentConversation = useConversation((s) => s.setCurrentConversation)
  const currentId = useConversation((s) => s.currentId)
  const setCurrentPageRoute = usePageRoute((s) => s.setCurrentPageRoute)
  const handleAddConversation = () => {
    setCurrentConversation()
  }
  console.log('allConversations', allConversations)
  const switchPage = () => {
    setCurrentPageRoute('setting')
  }
  return (
    <div>
      <div className="start-new-conversation" onClick={handleAddConversation}>
        <div>
          <img
            src={startNewConversation}
            style={{ width: '24px', height: '24px', verticalAlign: 'bottom' }}
          />
        </div>
        <span>开启新的对话</span>
      </div>
      <ConfigProvider
        theme={{
          components: {
            Menu: {
              /* 底色 */
              darkItemBg: '#2f3241',
              darkSubMenuItemBg: '#2f3241',
              darkPopupBg: '#2f3241',

              /* 文字 */
              darkItemColor: 'rgba(255,255,255,0.62)',
              darkItemHoverColor: 'rgba(255,255,255,0.88)',
              darkItemSelectedColor: '#FFFFFF',
              darkGroupTitleColor: 'rgba(255,255,255,0.38)',
              darkItemDisabledColor: 'rgba(255,255,255,0.28)',

              /* 交互底色（只有 hover / selected 两档） */
              darkItemHoverBg: 'rgba(255,255,255,0.05)',
              darkItemSelectedBg: 'rgba(59,130,246,0.18)',

              /* 选中左侧 3px 指示条 */
              activeBarBorderWidth: 3,
              /* 危险项 */
              darkDangerItemColor: '#FF7875',
              darkDangerItemHoverColor: '#FFA39E',
              darkDangerItemSelectedColor: '#FFFFFF',
              darkDangerItemSelectedBg: 'rgba(220,38,38,0.24)',

              /* 几何 */
              itemBorderRadius: 8,
              subMenuItemBorderRadius: 8,
              itemMarginInline: 8,
              itemPaddingInline: 12
            }
          }
        }}
      >
        <div className="conversation-container">
          <Menu
            style={{
              width: 256,
              marginTop: '10px',
              height: 'calc(100vh - 195px)',
              maxHeight: 'calc(100vh - 195px)',
              overflowY: 'auto'
            }}
            onSelect={(info) => {
              setCurrentConversation(info.key)
            }}
            selectedKeys={currentId ? [currentId] : undefined}
            mode="inline"
            theme={theme?.theme}
            defaultOpenKeys={['conversation']}
            items={[
              {
                key: 'conversation',
                label: '对话',
                children: allConversations.map((item) => {
                  return {
                    label: item.conversationContents?.[0]?.content,
                    key: item.conversationId
                  }
                })
              }
            ]}
          />
        </div>
      </ConfigProvider>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <UserOutlined width="24px" height="24px" />
          {userInfo?.userName}
        </div>
        <div>
          <button className={classNames('btn', 'btn-primary', 'btn-sm')}>退出登录</button>
        </div>
      </div>
      <div>
        <div
          className="start-new-conversation"
          style={{ justifyContent: 'initial', height: '32px' }}
          onClick={switchPage}
        >
          <div>
            <EditOutlined style={{ width: '24px', height: '24px', verticalAlign: 'bottom' }} />
          </div>
          <span>设置</span>
        </div>
      </div>
    </div>
  )
}

export default LeftContent
