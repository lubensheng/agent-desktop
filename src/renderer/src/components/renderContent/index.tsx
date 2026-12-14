import useConversation from '@renderer/store/conversation'
import { ConversationContentType } from '@renderer/type'
import { memo, useCallback, useEffect, useRef, useState } from 'react'
import ReactMarkdown from 'react-markdown'

interface ViewProps {
  id: string
  type: ConversationContentType
  content?: string
  isLoading?: boolean
  currentId: string
}

function RenderContent(props: ViewProps) {
  const { content, type, isLoading, id, currentId } = props

  // 如果说这个 type 是user 的话直接渲染就行了， 如果是 ai 则需要调用接口 sse的接口， 把与之关联的user 当content就行了
  const [costTime, setCostTime] = useState<number>(0)
  const startRef = useRef<number>(0)
  const timerRef = useRef<number | null>(null)
  const loadingRef = useRef(false)
  const updateCurrentConversationContentByContentIdAndConversationId = useConversation(
    (s) => s.updateCurrentConversationContentByContentIdAndConversationId
  )
  useEffect(() => {
    if (isLoading && type === 'assistant') {
      handleRequest()
    }
  }, [isLoading, type])

  // 渲染更新
  const update = useCallback(() => {
    const sec = (performance.now() - startRef.current) / 1000
    setCostTime(Number(sec.toFixed(2)))
  }, [])

  // 开始计时
  const startTimer = useCallback(() => {
    if (loadingRef.current) return
    loadingRef.current = true
    startRef.current = performance.now()
    update()
    timerRef.current = window.setInterval(update, 100) // 100ms 刷新，流畅
  }, [update])

  // 停止计时
  const stopTimer = useCallback(
    (content?: string) => {
      loadingRef.current = false
      if (timerRef.current) {
        clearInterval(timerRef.current)
        timerRef.current = null
      }
      update()
      if (content) {
        updateCurrentConversationContentByContentIdAndConversationId(content, id, currentId)
      }
    },
    [update]
  )

  // 重置
  const resetTimer = useCallback(() => {
    stopTimer()
    setCostTime(0)
  }, [stopTimer])

  // 模拟请求
  const handleRequest = async () => {
    resetTimer()
    startTimer()
    setTimeout(() => {
      stopTimer('回答完毕了xxxx')
    }, 5000)
  }

  return type === 'assistant' && isLoading ? (
    <div style={{ fontSize: '12px' }}>正在思考中。。{costTime} s</div>
  ) : (
    <ReactMarkdown>{content}</ReactMarkdown>
  )
}

export default memo(RenderContent)
