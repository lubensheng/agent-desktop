import { Flex, Switch, Tooltip } from 'antd'
import './index.css'
import { MoonOutlined, SunFilled, UserOutlined } from '@ant-design/icons'
import { useTheme } from '@renderer/themeContext'
import classNames from 'classnames'
import useUserInfo from '@renderer/store/userInfo'

function AppHeaderOperation() {
  const theme = useTheme()
  const userInfo = useUserInfo((s) => s.userInfo)
  return (
    <div className="custom-title-bar">
      <div className="title-bar-left">
        <span>Agent Desktop</span>
      </div>
      <div className="title-bar-actions">
        <Switch
          defaultChecked
          onChange={() => {
            theme.toggleTheme()
          }}
          checkedChildren={
            <Flex gap={4} justify="flex-start" align="center">
              <SunFilled />
            </Flex>
          }
          unCheckedChildren={
            <Flex gap={4} justify="flex-start" align="center">
              <MoonOutlined />
            </Flex>
          }
        />
      </div>
      <div style={{ transform: 'translate(10px, 3px)' }}>
        <Tooltip
          trigger="click"
          title={
            <div>
              <button className={classNames('btn', 'btn-primary', 'btn-sm')}>退出登录</button>
            </div>
          }
        >
          <button
            className={classNames('btn', 'btn-sm')}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            <UserOutlined width="24px" height="24px" />
            {userInfo?.userName}
          </button>
        </Tooltip>
      </div>
    </div>
  )
}

export default AppHeaderOperation
