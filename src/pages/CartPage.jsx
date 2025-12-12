import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function CartPage() {
  const cart = useSelector((s) => s.cart);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const [showCard, setShowCard] = useState(false);

  useEffect(() => {
    // نمایش کارت با انیمیشن ورود
    const timer = setTimeout(() => setShowCard(true), 100);
    return () => clearTimeout(timer);
  }, []);

  function handleCheckout() {
    nav("/checkout");
  }

  return (
    <div className="relative w-full mt-[106px] min-h-screen flex justify-center items-center">
      {/* بک‌گراند تاریک و مات */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1950&q=80"
          alt="background"
          className="w-full h-full object-cover filter blur-sm"
        />
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>
      </div>

      {/* کارت اصلی با انیمیشن ورود */}
      <div
        className={`relative z-10 w-[1023px] h-[507px] bg-white/20 backdrop-blur-md rounded-3xl shadow-2xl p-6 flex flex-col justify-between text-black
                    transition-all duration-700 transform ${
                      showCard
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 -translate-y-10"
                    }`}
      >
        {/* عنوان رنگی و متحرک */}
        <h2
          className="text-3xl font-extrabold text-center drop-shadow-md
                     bg-gradient-to-r from-green-400 via-teal-400 to-blue-500
                     bg-clip-text text-transparent animate-pulse"
        >
          🛒 سبد خرید
        </h2>

        {/* لیست آیتم‌ها بدون هاور */}
        {cart.items.length === 0 ? (
          <p className="text-center text-black/80 text-lg mt-4">
            سبد خرید خالی است 🍽️
          </p>
        ) : (
          <div className="flex-1 overflow-y-auto mt-4 space-y-4">
            {cart.items.map((i) => (
              <div
                key={i.idMeal}
                className="bg-white/30 backdrop-blur-sm p-2 rounded-xl flex items-center justify-between"
              >
                <img
                  src={i.strMealThumb}
                  alt={i.strMeal}
                  className="w-16 h-16 object-cover rounded"
                />
                <div className="flex-1 ml-2">
                  <h3 className="font-semibold text-sm">{i.strMeal}</h3>
                  <p className="text-black/70 text-xs">تعداد: {i.quantity}</p>
                </div>
                <button
                  onClick={() => dispatch(removeFromCart(i.idMeal))}
                  className="px-2 py-1 bg-red-500 text-white rounded text-xs"
                >
                  حذف
                </button>
              </div>
            ))}
          </div>
        )}

        {/* دکمه‌ها بدون هاور */}
        <div className="flex justify-between mt-4">
          <button
            onClick={() => dispatch(clearCart())}
            className="px-3 py-2 bg-yellow-400/80 text-gray-900 rounded text-sm"
          >
            پاک کردن
          </button>
          <button
            onClick={handleCheckout}
            className="px-3 py-2 bg-green-600 text-white rounded text-sm"
          >
            ادامه خرید
          </button>
        </div>
      </div>
    </div>
  );
}
