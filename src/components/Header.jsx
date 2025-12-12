import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../features/auth/authSlice'

export default function Header() {
  const auth = useSelector((s) => s.auth)
  const cart = useSelector((s) => s.cart)
  const dispatch = useDispatch()
  const nav = useNavigate()
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)

  const handleLogout = () => {
    dispatch(logout())
    nav('/login')
  }

  // کنترل نمایش هدر با اسکرول
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setVisible(false) // پنهان شدن هنگام اسکرول پایین
      } else {
        setVisible(true) // نمایش هنگام اسکرول بالا
      }
      setLastScrollY(window.scrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 shadow-sm transition-transform duration-500 ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
      style={{
        background: 'linear-gradient(to right, #fff7e6, #fde68a)', // گرادینت طلایی ملایم
        backdropFilter: 'blur(8px)',
      }}
    >
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        {/* سمت چپ */}
        <div className="flex items-center gap-4">
          <Link to="/">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/a/ab/Logo_TV_2015.png"
              alt="رستوران"
              className="h-12 w-auto rounded-md shadow-sm"
            />
          </Link>
          <nav className="hidden md:flex gap-3 text-gray-700 font-medium">
            <Link to="/" className="px-3 py-1 rounded hover:bg-yellow-100 transition">
              محصولات
            </Link>
            <Link to="/cart" className="px-3 py-1 rounded hover:bg-yellow-100 transition">
              سبد ({cart.items.length})
            </Link>
          </nav>
        </div>

        {/* سمت راست */}
        <div className="flex items-center gap-3 text-gray-700 font-medium">
          {auth.user ? (
            <>
              <Link to="/dashboard" className="px-3 py-1 hover:text-orange-600 transition">
                داشبورد
              </Link>
              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="px-3 py-1 hover:text-orange-600 transition">
                ورود
              </Link>
              <Link to="/register" className="px-3 py-1 hover:text-orange-600 transition">
                ثبت‌نام
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
