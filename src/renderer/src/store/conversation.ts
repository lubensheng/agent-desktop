import { create } from 'zustand'
import { combine } from 'zustand/middleware'
import { Action, State } from './type/conversationStoreType'
import { ConversationContentItem } from '@renderer/type'
import { buildUUid } from '@renderer/utils'

const useConversation = create<State & Action>(
  combine({ conversationList: [], currentId: '' } as State, (set) => {
    return {
      createCurrentConversationList(currentConversationItem) {
        set((preState) => {
          const aiID = buildUUid()
          const ai: ConversationContentItem = {
            id: aiID,
            content: '',
            type: 'assistant',
            isLoading: true,
            relationId: currentConversationItem.conversationContents[0].id
          }
          currentConversationItem.conversationContents[0].relationId = aiID
          currentConversationItem.conversationContents.push(ai)
          return {
            conversationList: [...preState.conversationList, currentConversationItem],
            currentId: currentConversationItem.conversationId
          }
        })
      },
      setCurrentConversationListByCurrentId(currentConversationContentItem, currentId) {
        set((preState) => {
          const conversationList = [...preState.conversationList]
          conversationList.forEach((item) => {
            if (item.conversationId === currentId) {
              if (currentConversationContentItem.type === 'assistant') {
                currentConversationContentItem.isLoading = false
                item.conversationContents = [
                  ...item.conversationContents,
                  currentConversationContentItem
                ]
              } else {
                const aiID = buildUUid()
                currentConversationContentItem.relationId = aiID
                item.conversationContents = [
                  ...item.conversationContents,
                  currentConversationContentItem,
                  {
                    id: aiID,
                    content: '',
                    type: 'assistant',
                    isLoading: true,
                    relationId: currentConversationContentItem.id
                  }
                ]
              }
            }
          })
          return {
            ...preState,
            conversationList
          }
        })
      },
      setCurrentConversation(id) {
        set((preState) => {
          return {
            ...preState,
            currentId: id
          }
        })
      },
      updateCurrentConversationContentByContentIdAndConversationId(
        content,
        contentId,
        conversationId
      ) {
        set((preState) => {
          const conversationList = [...preState.conversationList]
          conversationList.forEach((item) => {
            if (item.conversationId === conversationId) {
              item.conversationContents.forEach((item) => {
                if (item.id === contentId) {
                  debugger
                  item.content = content
                  item.isLoading = false
                }
              })
            }
          })
          return {
            ...preState,
            conversationList
          }
        })
      }
    }
  })
)

export default useConversation
