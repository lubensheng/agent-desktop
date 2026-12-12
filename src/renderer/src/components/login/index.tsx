import { Button, Form, Input } from 'antd'
import styles from './index.module.less'
import { useEffect } from 'react'
import useUserInfo from '@renderer/store/userInfo'
import server from '@renderer/server'

function Login() {
  const setUserInfo = useUserInfo((s) => s.setUserInfo)
  const [form] = Form.useForm()
  const handleEnter = (e: KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleLogin()
    }
  }
  useEffect(() => {
    document.addEventListener('keydown', handleEnter)
    return () => {
      document.removeEventListener('keydown', handleEnter)
    }
  }, [])
  const handleLogin = async () => {
    try {
      const values = await form.validateFields()
      console.log(values)
      const r = await server.post<{ body: { data: { userName: string; token: string } } }>(
        '/role/regiter',
        {
          userName: values.account,
          password: values.password
        }
      )
      console.log(r)
      // 服务端稍后再写，
      setUserInfo({
        userName: values.account,
        token: r.body.data.token,
      });
    } catch (e) {
      console.error(e)
    }
  }
  return (
    <div>
      <div className={styles['form-container']}>
        <Form form={form} className={styles.form}>
          <h2 className={styles.title}>Agent Desktop</h2>
          <Form.Item
            name="account"
            label={<span className={styles.label}>账号</span>}
            rules={[{ required: true, message: '请输入账号' }]}
          >
            <Input placeholder="请输入账号" />
          </Form.Item>
          <Form.Item
            name="password"
            label={<span className={styles.label}>密码</span>}
            rules={[{ required: true, message: '请输入密码' }]}
          >
            <Input.Password placeholder="请输入密码" />
          </Form.Item>
          <div>
            <Button type="primary" className={styles.submit} onClick={handleLogin}>
              登录
            </Button>
          </div>
        </Form>
      </div>
    </div>
  )
}

export default Login
