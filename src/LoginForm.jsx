import { useState } from 'react'
import './LoginForm.css'

export default function LoginForm() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)

  const toggleShow = () => setShowPassword((s) => !s)

  const handleSubmit = (e) => {
    e.preventDefault()
    // placeholder submit
    alert(`Email: ${email}\nPassword: ${password}\nRemember: ${remember}`)
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h2 className="brand">IKEA</h2>

        <label className="label">Електронна пошта або мобільний номер</label>
        <input
          className="input"
          type="text"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder=""
          required
        />
        <p className="hint">By entering your mobile number and one-time code sign-in option, you agree to receive a one-time verification code via SMS from IKEA. Message and data rates may apply.</p>

        <label className="label">Пароль</label>
        <div className="password-wrap">
          <input
            className="input"
            type={showPassword ? 'text' : 'password'}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="button" className="eye" onClick={toggleShow} aria-label="toggle password">
            {showPassword ? '🙈' : '👁️'}
          </button>
        </div>
        <a className="forgot" href="#">Забули свій пароль?</a>

        <label className="checkbox">
          <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} />
          <span>Зберегти інформацію</span>
        </label>

        <button className="primary" type="submit">ПРОДОВЖИТИ</button>

        <div className="separator">У вас ще немає облікового запису? Створіть його:</div>
        <button type="button" className="secondary">СТВОРИТИ АККАУНТ</button>
      </form>
    </div>
  )
}
