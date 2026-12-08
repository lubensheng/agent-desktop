import startNewConversation from '../../assets/appIcon/startNewConversation.svg'
import './index.css';

function LeftContent() {
  return (
    <div>
      <div className="start-new-conversation">
        <div>
          <img src={startNewConversation} style={{ width: '24px', height: '24px', verticalAlign: 'bottom' }} />
        </div>
        <span>开启新的对话</span>
      </div>
    </div>
  )
}

export default LeftContent
