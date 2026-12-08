import AppHeaderOperation from './components/appHeaderOperation'
import LeftContent from './components/leftContent'
import RightContent from './components/rightContent'
import './assets/app.css'
import { ThemeProvider } from './themeContext'
import useUserInfo from './store/userInfo'
import Login from './components/login'

function App(): React.JSX.Element {
  const userInfo = useUserInfo((s) => s.userInfo)
  return (
    <ThemeProvider>
      <div className="app-container">
        <AppHeaderOperation />
        {userInfo ? (
          <div className="app-main">
            <LeftContent />
            <RightContent />
          </div>
        ) : (
          <Login />
        )}
      </div>
    </ThemeProvider>
  )
}

export default App
