import {
  ConfigProvider,
  Form,
  Input,
  message,
  Select,
  Tooltip,
  theme as antdTheme,
  Tabs,
  Checkbox
} from 'antd'
import './index.css'
import {
  agentList,
  globalTokenDark,
  globalTokenLight,
  selectThemeDark,
  selectThemeLight,
  tabsDark,
  tabsLight
} from './constants'
import { PlusCircleOutlined, SendOutlined } from '@ant-design/icons'
import AnswerContent from '../answerContent'
import useConversation from '@renderer/store/conversation'
import { buildUUid } from '@renderer/utils'
import { useEffect } from 'react'
import { useTheme } from '@renderer/themeContext'
import useSkillInfo from '@renderer/store/useSkillInfo'
const { TextArea } = Input

function RightContent() {
  const [form] = Form.useForm()
  const theme = useTheme()
  const createCurrentConversationList = useConversation((s) => s.createCurrentConversationList)
  const setCurrentConversationListByCurrentId = useConversation(
    (s) => s.setCurrentConversationListByCurrentId
  )
  const skillList = useSkillInfo((s) => s.skillList)
  const currentId = useConversation((s) => s.currentId)
  const conversationList = useConversation((s) => s.conversationList)
  useEffect(() => {
    if (!currentId) {
      form.setFieldValue('userInput', undefined)
    }
  }, [currentId])
  const getLastSendMsgStatus = () => {
    const list = conversationList.find(
      (item) => item.conversationId === currentId
    )?.conversationContents
    if (list) {
      return list[list.length - 1].type === 'assistant' && list[list.length - 1].isLoading
    }
    return false
  }

  const handleSend = () => {
    if (getLastSendMsgStatus()) {
      return
    }
    const value = form.getFieldValue('userInput')
    if (!value) {
      message.warning('空白内容不支持发送')
      return
    }
    if (!currentId) {
      form.setFieldValue('userInput', undefined)
      createCurrentConversationList({
        conversationId: buildUUid(),
        conversationContents: [
          {
            id: buildUUid(),
            type: 'user',
            content: value,
            relationId: ''
          }
        ]
      })
    } else {
      setCurrentConversationListByCurrentId(
        {
          id: buildUUid(),
          type: 'user',
          content: value,
          relationId: ''
        },
        currentId
      )
    }
  }

  return (
    <div className="right-content-container">
      <AnswerContent currentId={currentId} />
      <div
        className="init-conversation-container"
        onKeyDown={(e) => {
          if (e.key.toLocaleLowerCase() === 'enter') {
            e.preventDefault()
            handleSend()
          }
        }}
      >
        <Form form={form}>
          <Form.Item name="userInput">
            <TextArea
              autoSize={{ maxRows: 6, minRows: 6 }}
              style={{ border: 'none' }}
              className="text-area"
            />
          </Form.Item>
        </Form>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            padding: '0 10px',
            alignItems: 'center',
            marginBottom: '5px'
          }}
        >
          <div>
            <Tooltip
              trigger="click"
              title={
                <div style={{ width: '270px' }} className="tab-container">
                  <ConfigProvider
                    theme={{
                      algorithm:
                        theme.theme === 'dark'
                          ? antdTheme.darkAlgorithm
                          : antdTheme.defaultAlgorithm,
                      token: {
                        ...(theme.theme === 'dark' ? globalTokenDark : globalTokenLight),
                        colorBorderSecondary:
                          theme.theme === 'dark' ? 'rgba(255,255,255,0.08)' : '#EFF1F4'
                      },
                      components: { Tabs: theme.theme === 'dark' ? tabsDark : tabsLight }
                    }}
                  >
                    <Tabs
                      tabPlacement="start"
                      items={[
                        {
                          label: <span>Skills</span>,
                          key: 'skill',
                          children: (
                            <div style={{ maxHeight: '256px', overflowY: 'auto', width: '155px' }}>
                              <Checkbox.Group>
                                {skillList.map((item) => {
                                  return (
                                    <Checkbox key={item.filePath} value={item.filePath}>
                                      <div
                                        style={{
                                          width: '90px',
                                          overflow: 'hidden',
                                          whiteSpace: 'nowrap',
                                          textOverflow: 'ellipsis'
                                        }}
                                      >
                                        {item.skillName}
                                      </div>
                                    </Checkbox>
                                  )
                                })}
                              </Checkbox.Group>
                            </div>
                          )
                        },
                        {
                          label: <span>Mcp</span>,
                          key: 'mcp'
                        }
                      ]}
                    />
                  </ConfigProvider>
                </div>
              }
            >
              <div className="select-tool-container" style={{ cursor: 'pointer' }}>
                <PlusCircleOutlined />
              </div>
            </Tooltip>
          </div>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <ConfigProvider
              theme={{
                algorithm:
                  theme.theme === 'dark' ? antdTheme.darkAlgorithm : antdTheme.defaultAlgorithm,
                token: theme.theme === 'dark' ? globalTokenDark : globalTokenLight,
                components: {
                  Select: theme.theme === 'dark' ? selectThemeDark : selectThemeLight
                }
              }}
            >
              <Select options={agentList} defaultValue="custom-agent" style={{ border: 'none' }} />
            </ConfigProvider>
            <div
              style={{ cursor: getLastSendMsgStatus() ? 'not-allowed' : 'pointer' }}
              onClick={handleSend}
            >
              <Tooltip title="发送">
                <SendOutlined />
              </Tooltip>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RightContent
