import { create } from 'zustand'
import { combine } from 'zustand/middleware'

export type SkillItem = {
  // 技能的主目录 这个不存服务器上，不上云，资源有限，直接存本地, 也就是说删除了，就没了
  filePath: string
  // 技能名称
  skillName: string
  // 技能描述
  skillDesc: string
  // 正文不存。占内存，等用到了去读就行了
}

type State = {
  skillList: SkillItem[]
}

type Action = {
  setSkillList: (skillItem: SkillItem) => void
}

const useSkillInfo = create<State & Action>(
  combine(
    {
      skillList: new Array(20)
        .fill(1)
        .map((_i, index) => ({
          filePath: '/d/skill' + index,
          skillName: '测试技能' + index,
          skillDesc: '测试技能' + index
        })) as SkillItem[]
    },
    (set) => {
      return {
        setSkillList: (skillItem) => {
          set((preState) => ({
            skillList: [...preState.skillList, skillItem]
          }))
        }
      }
    }
  )
)

export default useSkillInfo
