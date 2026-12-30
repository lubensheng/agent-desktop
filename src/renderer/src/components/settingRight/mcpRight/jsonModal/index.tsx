import { Editor } from '@monaco-editor/react'
import Input from '@renderer/components/input'
import { Form, Modal } from 'antd'
import classNames from 'classnames'
import { useState } from 'react'
import styles from './index.module.less';
import { useTheme } from '@renderer/themeContext'
import commonStyle from '../../common.module.less';

interface ViewProps {
  isOpen: boolean
  onClose: () => void
  onSure: () => void
}

function JsonModal(props: ViewProps) {
  const { isOpen, onClose, onSure } = props
  const [code, setCode] = useState('')
  const theme = useTheme();
  return (
    <Modal
      getContainer={() => document.querySelector('.app-container')!}
      open={isOpen}
      onCancel={onClose}
      className={styles['modal-container']}
      title={<div className={commonStyle.title}>从JSON导入</div>}
      footer={
        <div>
          <button className={classNames('btn', 'btn-sm')}>取消</button>
          <button className={classNames('btn', 'btn-primary', 'btn-sm')} style={{ marginLeft: '10px' }}>确定</button>
        </div>
      }
    >
      <Form>
        <Form.Item name="url" label={<div className={commonStyle.text}>mcp服务地址</div>}>
          <Input />
        </Form.Item>
        <Editor
          theme={theme.theme === 'dark' ? 'vs-dark' : 'light'}
          language="json"
          value={code}
          onChange={(v) => setCode(v ?? '')}
          height="280px"
          className={styles['edit-json']}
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
