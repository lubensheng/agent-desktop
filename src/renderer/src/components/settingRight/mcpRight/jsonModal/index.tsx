import { Editor } from '@monaco-editor/react'
import Input from '@renderer/components/input'
import { Form, Modal } from 'antd'
import classNames from 'classnames'
import { useState } from 'react'

interface ViewProps {
  isOpen: boolean
  onClose: () => void
  onSure: () => void
}

function JsonModal(props: ViewProps) {
  const { isOpen, onClose, onSure } = props
  const [code, setCode] = useState('')
  return (
    <Modal
      getContainer={() => document.querySelector('.app-container')!}
      open={isOpen}
      onCancel={onClose}
      title="从JSON导入"
      footer={
        <div>
          <button className={classNames('btn', 'btn-sm')}>取消</button>
          <button className={classNames('btn', 'btn-primary', 'btn-sm')} style={{ marginLeft: '10px' }}>确定</button>
        </div>
      }
    >
      <Form>
        <Form.Item name="url" label="mcp服务地址">
          <Input />
        </Form.Item>
        <Editor
          language="json"
          value={code}
          onChange={(v) => setCode(v ?? '')}
          height="280px"
          options={{
            formatOnPaste: true,
            formatOnType: true,
            automaticLayout: true
          }}
        />
      </Form>
    </Modal>
  )
}

export default JsonModal
