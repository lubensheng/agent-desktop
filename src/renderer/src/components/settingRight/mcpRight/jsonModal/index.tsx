import { Editor } from '@monaco-editor/react'
import Input from '@renderer/components/input'
import { Form, Modal } from 'antd'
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
    <Modal open={isOpen} onCancel={onClose} title="从JSON导入">
      <Form>
        <Form.Item name="url" label="mcp服务地址">
          <Input />
        </Form.Item>
        <Editor
          language="json"
          value={code}
          onChange={(v) => setCode(v ?? '')}
          height="320px"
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
