import { AgentType } from '@renderer/components/agentSelect/type'
import { create } from 'zustand'
import { combine } from 'zustand/middleware'

export type SelectAgent =Omit<AgentType, 'llms'> & { modelName: string }

const useAgentList = create<{
  agentList: AgentType[]
  setAgentInfo: (agentInfo: AgentType) => void
  currentSelectAgent: SelectAgent | null
  setCurrentSelectAgent: (agentInfo: SelectAgent | null) => void
}>(
  combine(
    {
      agentList: [
        {
          agentName: '内置数据处理agent',
          agentType: 'local',
          llms: [
            {
              apiKey: 'ceshi',
              apiUrl: 'ceshi',
              llmName: 'deepseek'
            }
          ]
        },
        {
          agentName: '外部聊天agent',
          agentType: 'remote',
          llms: [
            {
              apiKey: 'ceshi',
              apiUrl: 'ceshi',
              llmName: 'deepseek'
            }
          ]
        }
      ] as AgentType[],
      currentSelectAgent: {
        agentName: '内置数据处理agent',
        agentType: 'local',
        modelName: 'deepseek'
      } as SelectAgent | null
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
