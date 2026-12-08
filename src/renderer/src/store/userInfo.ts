import { create } from 'zustand'
import { combine } from 'zustand/middleware'
const useUserInfo = create<{
  userInfo: { userName: string } | null
  setUserInfo: (userInfo: { userName: string } | null) => void
}>(
  combine({ userInfo: null as { userName: string } | null }, (set) => {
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
