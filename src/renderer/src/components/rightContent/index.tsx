import { ConfigProvider, Form, Input, message, Select, Tooltip, theme as antdTheme } from 'antd'
import './index.css'
import {
  agentList,
  globalTokenDark,
  globalTokenLight,
  selectThemeDark,
  selectThemeLight
} from './constants'
import { SendOutlined } from '@ant-design/icons'
import AnswerContent from '../answerContent'
import useConversation from '@renderer/store/conversation'
import { buildUUid } from '@renderer/utils'
import { useEffect } from 'react'
import { useTheme } from '@renderer/themeContext'
const { TextArea } = Input

function RightContent() {
  const [form] = Form.useForm()
  const theme = useTheme()
  const createCurrentConversationList = useConversation((s) => s.createCurrentConversationList)
  const setCurrentConversationListByCurrentId = useConversation(
    (s) => s.setCurrentConversationListByCurrentId
  )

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
      <div className="init-conversation-container">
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
            flexDirection: 'row-reverse',
            gap: '10px',
            padding: '0 10px',
            alignItems: 'center',
            marginBottom: '5px'
          }}
        >
          <div
            style={{ cursor: getLastSendMsgStatus() ? 'not-allowed' : 'pointer' }}
            onClick={handleSend}
          >
            <Tooltip title="发送">
              <SendOutlined />
            </Tooltip>
          </div>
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
        </div>
      </div>
    </div>
  )
}

export default RightContent
