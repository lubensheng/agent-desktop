import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react'

type Theme = 'light' | 'dark'
interface ThemeContextValue {
  theme: Theme // 实际生效的主题
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | null>(null)

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('light')

  // 应用到 DOM
  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.style.colorScheme = theme
    let toolBarStyleConfig = {
      color: '#2f3241',
      symbolColor: '#74b1be',
      height: 44,
    }
    if (theme === 'light') {
      toolBarStyleConfig = {
        color: '#fff',
        symbolColor: '#74b1be',
        height: 44 
      }
    }
    window.electron.ipcRenderer.send('update-title-bar-theme', toolBarStyleConfig);
  }, [theme])

  const toggleTheme = useCallback(() => {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }, [theme, setTheme])

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme])

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
