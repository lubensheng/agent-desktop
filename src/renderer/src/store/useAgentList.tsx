import { AgentType } from '@renderer/components/agentSelect/type'
import { create } from 'zustand'
import { combine } from 'zustand/middleware'
const useAgentList = create<{
  agentList: AgentType[]
  setAgentInfo: (agentInfo: AgentType) => void
  currentSelectAgent: AgentType | null
  setCurrentSelectAgent: (agentInfo: AgentType | null) => void
}>(
  combine(
    {
      agentList: [
        { agentName: '内置数据处理agent', agentType: 'local' },
        { agentName: '外部聊天agent', agentType: 'remote' }
      ] as AgentType[],
      currentSelectAgent: { agentName: '内置数据处理agent', agentType: 'local' } as AgentType | null
    },
    (set) => {
      return {
        setAgentInfo: (agentInfo) => {
          set((preState) => ({
            agentList: [...preState.agentList, agentInfo]
          }))
        },
        setCurrentSelectAgent: (agentInfo) => {
          set({
            currentSelectAgent: agentInfo
          })
        }
      }
    }
  )
)

export default useAgentList
