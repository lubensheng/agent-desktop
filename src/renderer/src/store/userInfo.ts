import { create } from 'zustand'
import { combine } from 'zustand/middleware'
const useUserInfo = create<{
  userInfo: { userName: string; token: string } | null
  setUserInfo: (userInfo: { userName: string; token: string } | null) => void
}>(
  combine({ userInfo: { userName: '测试账号', token: 'xxx' } as { userName: string; token: string } | null }, (set) => {
    return {
      setUserInfo: (userInfo) => {
        set(() => ({
          userInfo
        }))
      }
    }
  })
)

export default useUserInfo
