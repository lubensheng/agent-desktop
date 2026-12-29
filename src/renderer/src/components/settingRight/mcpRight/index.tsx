import classNames from 'classnames'
import commonStyles from '../common.module.less'
import Search from '../skillRight/search'
import JsonModal from './jsonModal'
import { useState } from 'react'

function McpRight() {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between' }}>
        <div>
          <div className={commonStyles.title}>Mcp</div>
          <div className={commonStyles['title-desc']}>配置MCP服务</div>
        </div>
        <div style={{ display: 'flex', paddingTop: '5px', alignItems: 'center' }}>
          <Search />
          <div
            style={{ marginLeft: '5px' }}
            onClick={() => {
              setIsOpen(true)
            }}
          >
            <button className={classNames('btn', 'btn-primary', 'btn-sm')}>从json导入</button>
          </div>
        </div>
      </div>
      <JsonModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSure={() => {
          setIsOpen(false)
        }}
      />
    </div>
  )
}

export default McpRight
