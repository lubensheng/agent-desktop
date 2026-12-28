import { create } from 'zustand'
import { combine } from 'zustand/middleware'

type PageRoute = 'conversation' | 'setting';

const usePageRoute = create<{
  currentPageRoute: PageRoute
  setCurrentPageRoute: (currentPageRoute: PageRoute) => void
}>(
  combine({ currentPageRoute: 'conversation' as PageRoute }, (set) => {
    return {
      setCurrentPageRoute: (currentPageRoute) => {
        set(() => ({
          currentPageRoute
        }))
      }
    }
  })
)

export default usePageRoute
