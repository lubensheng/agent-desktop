type ConversationContentType = 'user' | 'assistant'

type ConversationContentItem = {
  // 当前内容id
  id: string;
  // 当前内容类型 
  type: ConversationContentType;
  // 当前内容
  content: string;
  // 关联对话的id 最近的
  relationId: string;
  isLoading?: boolean;
}

type ConversationItem = {
  conversationId: string;
  conversationContents: ConversationContentItem[]
}

export type {
  ConversationItem,
  ConversationContentType,
  ConversationContentItem
}