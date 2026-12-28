import { ConfigProvider, Menu } from 'antd'
import startNewConversation from '../../assets/appIcon/startNewConversation.svg'
import './index.css'
import { EditOutlined, UserOutlined } from '@ant-design/icons'
import { useTheme } from '@renderer/themeContext'
import useUserInfo from '@renderer/store/userInfo'
import BtnComponent from '../btnComponent'
import useConversation from '@renderer/store/conversation'
import usePageRoute from '@renderer/store/pageRoute'

function LeftContent() {
  const theme = useTheme()
  const userInfo = useUserInfo((s) => s.userInfo)
  const allConversations = useConversation((s) => s.conversationList)
  const setCurrentConversation = useConversation((s) => s.setCurrentConversation)
  const currentId = useConversation((s) => s.currentId)
  const setCurrentPageRoute = usePageRoute(s => s.setCurrentPageRoute)
  const handleAddConversation = () => {
    setCurrentConversation()
  }
  console.log('allConversations', allConversations)
  const switchPage = () => {
    setCurrentPageRoute('setting');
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
              darkItemBg: '#2f3241', // 深色菜单整体背景
              darkSubMenuItemBg: 'rgba(255, 255, 255, 0.04)',
              darkItemSelectedBg: '#2f3241' // 深色菜单整体背景
            }
          }
        }}
      >
        <div className="conversation-container">
          <Menu
            style={{
              width: 256,
              marginTop: '10px',
              height: 'calc(100vh - 200px)',
              maxHeight: 'calc(100vh - 200px)',
              overflowY: 'auto'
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

      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
          <UserOutlined width="24px" height="24px" />
          {userInfo?.userName}
        </div>
        <div>
          <BtnComponent text="退出登录" />
        </div>
      </div>
      <div>
        <div className="start-new-conversation" style={{ justifyContent: 'initial' }} onClick={switchPage}>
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
