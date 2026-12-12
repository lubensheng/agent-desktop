import { create } from 'zustand'
import { combine } from 'zustand/middleware'
const useUserInfo = create<{
  userInfo: { userName: string; token: string } | null
  setUserInfo: (userInfo: { userName: string; token: string } | null) => void
}>(
  combine({ userInfo: null as { userName: string; token: string } | null }, (set) => {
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
