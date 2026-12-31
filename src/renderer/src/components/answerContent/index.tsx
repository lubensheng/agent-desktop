import { SelectAgent } from '@renderer/store/useAgentList';
import RenderContent from '../renderContent'
import styles from './index.module.less'
import useConversation from '@renderer/store/conversation'

interface ViewProps {
  currentId?: string;
  currentAgent: SelectAgent | null;
}

function AnswerContent(props: ViewProps) {
  const { currentId, currentAgent } = props
  const allConversations = useConversation((s) => s.conversationList)
  const currentConversationList = allConversations.find((item) => item.conversationId === currentId)

  const getRelateContentByRelationId = (relationId: string) => {
    return (
      currentConversationList?.conversationContents.find((item) => item.id === relationId)
        ?.content || undefined
    )
  }

  return (
    <div className={styles['answer-content-container']}>
      {!currentConversationList?.conversationContents?.length ? (
        <div className={styles['empty-tip']}>今天计划干什么？</div>
      ) : (
        currentConversationList?.conversationContents?.map((item) => {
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
                  relationContent={
                    item.type === 'assistant'
                      ? getRelateContentByRelationId(item.relationId)
                      : undefined
                  }
                  currentAgent={currentAgent}
                />
              </div>
            </div>
          )
        })
      )}
    </div>
  )
}

export default AnswerContent
