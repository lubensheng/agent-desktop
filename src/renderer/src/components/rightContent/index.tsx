import { Input, Select, Tooltip } from 'antd'
import './index.css'
import { agentList } from './constants'
import { SendOutlined } from '@ant-design/icons'
import AnswerContent from '../answerContent'
const { TextArea } = Input

function RightContent() {
  return (
    <div className="right-content-container">
      <AnswerContent />
      <div className="init-conversation-container">
        <TextArea
          autoSize={{ maxRows: 6, minRows: 6 }}
          style={{ border: 'none' }}
          className="text-area"
        />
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
          <div style={{ cursor: 'pointer' }}>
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
