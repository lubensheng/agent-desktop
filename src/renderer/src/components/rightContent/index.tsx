import { Form, Input, message, Select, Tooltip } from 'antd'
import './index.css'
import { agentList } from './constants'
import { SendOutlined } from '@ant-design/icons'
import AnswerContent from '../answerContent'
import useConversation from '@renderer/store/conversation'
const { TextArea } = Input

function RightContent() {
  const [form] = Form.useForm()
  const createCurrentConversationList = useConversation((s) => s.createCurrentConversationList)
  const setCurrentConversationListByCurrentId = useConversation(
    (s) => s.setCurrentConversationListByCurrentId
  )
  const currentId = useConversation((s) => s.currentId)
  const handleSend = () => {
    const value = form.getFieldValue('userInput')
    if (!value) {
      message.warning('空白内容不支持发送')
      return
    }
    if (!currentId) {
      createCurrentConversationList({
        conversationId: new Date().getTime().toString(),
        conversationContents: [
          {
            id: new Date().getTime().toString(),
            type: 'user',
            content: value,
            relationId: ''
          }
        ]
      })
    } else {
      setCurrentConversationListByCurrentId(
        {
          id: new Date().getTime().toString(),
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
          <div style={{ cursor: 'pointer' }} onClick={handleSend}>
            <Tooltip title="发送">
              <SendOutlined />
            </Tooltip>
          </div>
          <Select options={agentList} defaultValue="custom-agent" style={{ border: 'none' }} />
        </div>
      </div>
    </div>
  )
}

export default RightContent
