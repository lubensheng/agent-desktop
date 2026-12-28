import AppHeaderOperation from './components/appHeaderOperation'
import LeftContent from './components/leftContent'
import RightContent from './components/rightContent'
import './assets/app.css'
import { ThemeProvider } from './themeContext'
import useUserInfo from './store/userInfo'
import Login from './components/login'
import usePageRoute from './store/pageRoute'
import ConversationPage from './pages/conversationPage'
import SetPage from './pages/setPage'

function App(): React.JSX.Element {
  const userInfo = useUserInfo((s) => s.userInfo)
  const currentPageRoute = usePageRoute((s) => s.currentPageRoute)

  return (
    <ThemeProvider>
      <div className="app-container">
        <AppHeaderOperation />
        {userInfo ? (
          <div className="app-main">
            {currentPageRoute === 'setting' ? <SetPage /> : <ConversationPage />}
          </div>
        ) : (
          <Login />
        )}
      </div>
    </ThemeProvider>
  )
}

export default App
