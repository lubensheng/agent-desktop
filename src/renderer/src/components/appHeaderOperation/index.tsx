import { Flex, Switch } from 'antd'
import './index.css'
import { MoonOutlined, SunFilled } from '@ant-design/icons'
import { useTheme } from '@renderer/themeContext';

function AppHeaderOperation() {
  const theme = useTheme();
  return (
    <div className="custom-title-bar">
      <div className="title-bar-left">
        <span>Agent Desktop</span>
      </div>
      <div className="title-bar-actions">
        <Switch
          defaultChecked
          onChange={() => {
            theme.toggleTheme();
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
    </div>
  )
}

export default AppHeaderOperation
