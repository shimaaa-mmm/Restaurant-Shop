import React from "react";
import { useSelector } from "react-redux";

export default function Dashboard() {
  const auth = useSelector((s) => s.auth);
  const cart = useSelector((s) => s.cart);

  return (
    <div className="relative w-full mt-[181px] min-h-screen flex justify-center items-center bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1950&q=80')] bg-cover bg-center">
      {/* 🔹 لایه‌ی تیره نیمه‌شفاف روی بک‌گراند */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"></div>

      {/* 🔹 محتوای داشبورد */}
      <div className="relative z-10 backdrop-blur-lg bg-white/70 p-10 rounded-3xl shadow-2xl w-[90%] md:w-[600px] border border-white/70 text-gray-800 animate-fadeIn">
        {/* عنوان اصلی */}
        <h2
          className="text-5xl text-center font-extrabold mb-6 
  bg-gradient-to-r from-green-400 via-teal-400 to-blue-500 
  bg-clip-text text-transparent 
  animate-pulse transition-all duration-500 ease-in-out 
  hover:scale-110 hover:from-pink-400 hover:via-purple-400 hover:to-indigo-500"
        >
          داشبورد
        </h2>

        {/* نام کاربر */}
        <p
          className="text-lg mb-4 text-right text-gray-800 animate-fadeIn delay-200"
          dir="rtl"
        >
          <span className="font-semibold text-teal-600">کاربر:</span>{" "}
          {auth.user ? auth.user.username : "---"}
        </p>

        {/* عنوان لیست خرید */}
        <h3 className="text-2xl text-right font-semibold text-gray-900 mb-4 animate-slideUp bg-gradient-to-r from-teal-400 to-green-500 bg-clip-text text-transparent">
          خریدهای شما (موقت)
        </h3>

        {/* لیست خرید */}
        {cart.items.length > 0 ? (
          <ul className="list-disc list-inside text-gray-900 space-y-2 text-right">
            {cart.items.map((i) => (
              <li
                key={i.idMeal}
                className="bg-white/70 text-left p-3 rounded-lg shadow-sm transition-all duration-300 transform hover:scale-105 hover:shadow-xl hover:bg-gradient-to-r hover:from-green-100 hover:to-teal-100"
              >
                <span className="font-semibold text-teal-700">{i.strMeal}</span>{" "}
                × {i.quantity}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-600 animate-fadeIn delay-300">
            هیچ خریدی انجام نشده است.
          </p>
        )}
      </div>

      {/* 🔹 انیمیشن‌های سفارشی Tailwind */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.97); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes slideDown {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-in-out forwards;
        }
        .animate-slideDown {
          animation: slideDown 0.8s ease-out forwards;
        }
        .animate-slideUp {
          animation: slideUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
