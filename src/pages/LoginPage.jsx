import React, { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loginUser } from '../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const auth = useSelector((s) => s.auth)
  const nav = useNavigate()

  useEffect(() => {
    if (auth.user) nav('/')
  }, [auth.user, nav])

  async function handleSubmit(e) {
    e.preventDefault()
    await dispatch(loginUser({ username, password }))
    if (!auth.error) nav('/')
  }

  return (
    <div className="min-h-screen mt-[-233px] flex items-center justify-center via-[#ffe8c8] to-[#ffd7a8]">
      <div className="w-full max-w-md bg-white/90 backdrop-blur-sm border border-orange-200 text-gray-800 rounded-3xl shadow-2xl p-10 transform hover:scale-[1.01] transition duration-500">
        <h2 className="text-3xl font-extrabold mb-8 text-center text-orange-700 drop-shadow-sm">
          🍴 ورود به حساب رستوران
        </h2>

        {auth.error && (
          <p className="text-red-600 text-center mb-4 font-medium">
            ⚠️ خطا: {auth.error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="نام کاربری"
            className="border border-orange-300 bg-orange-50 text-gray-700 rounded-xl px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition placeholder:text-gray-400"
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="رمز عبور"
            type="password"
            className="border border-orange-300 bg-orange-50 text-gray-700 rounded-xl px-5 py-3 text-lg focus:outline-none focus:ring-2 focus:ring-orange-400 transition placeholder:text-gray-400"
          />
          <button
            type="submit"
            className="mt-4 bg-gradient-to-r from-orange-500 to-amber-400 text-white font-bold py-3 rounded-xl hover:from-orange-600 hover:to-amber-500 hover:shadow-lg transition text-lg"
          >
            ورود به حساب
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          حساب کاربری ندارید؟{' '}
          <span className="text-orange-600 hover:underline cursor-pointer">
            ثبت‌نام کنید
          </span>
        </p>
      </div>
    </div>
  )
}
