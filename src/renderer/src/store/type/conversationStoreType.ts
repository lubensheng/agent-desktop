import { ConversationContentItem, ConversationItem } from '@renderer/type'

type State = {
  conversationList: ConversationItem[]
  currentId?: string
}

type Action = {
  createCurrentConversationList: (currentConversationItem: ConversationItem) => void
  setCurrentConversationListByCurrentId: (
    currentConversationContentItem: ConversationContentItem,
    currentId: string
  ) => void
  setCurrentConversation: (id?: string) => void
  updateCurrentConversationContentByContentIdAndConversationId: (
    content: string,
    contentId: string,
    conversationId: string
  ) => void
}

export type { State, Action }
