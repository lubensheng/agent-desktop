import RenderContent from '../renderContent'
import styles from './index.module.less'
import useConversation from '@renderer/store/conversation'

interface ViewProps {
  currentId?: string
}

function AnswerContent(props: ViewProps) {
  const { currentId } = props
  const allConversations = useConversation((s) => s.conversationList)
  const currentConversationList = allConversations.find((item) => item.conversationId === currentId)
  console.log('currentConversationList', currentConversationList)
  return (
    <div className={styles['answer-content-container']}>
      {currentConversationList?.conversationContents?.map((item) => {
        return (
          <div key={item.id}>
            <div
              style={
                item.type === 'user'
                  ? { display: 'flex', flexDirection: 'row-reverse' }
                  : undefined
              }
            >
              <RenderContent
                id={item.id}
                content={item.content}
                type={item.type}
                isLoading={item.isLoading}
                currentId={currentId!}
              />
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default AnswerContent
