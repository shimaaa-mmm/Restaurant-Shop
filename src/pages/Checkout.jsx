import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Checkout() {
  const cart = useSelector((s) => s.cart);
  const [address, setAddress] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const dispatch = useDispatch();
  const nav = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!address || cart.items.length === 0) {
      alert("لطفاً آدرس و آیتم‌های سبد خرید را وارد کنید!");
      return;
    }
    dispatch(clearCart());
    alert(
      `✅ سفارش شما ثبت شد!\nآدرس: ${address}\nتاریخ: ${date}\nزمان: ${time}`
    );
    nav("/");
  }

  return (
    <div className="min-h-screen mt-[144px] flex items-center justify-center ">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl p-12"
      >
        <h2 className="text-4xl font-extrabold mb-10 text-gray-800 text-center">
          تکمیل سفارش
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="آدرس دقیق (شهر، خیابان، کوچه)"
            className="border text-right border-gray-300 rounded-xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-green-400 transition"
            required
          />

          <div className="flex flex-col md:flex-row gap-4">
            <input
              value={date}
              onChange={(e) => setDate(e.target.value)}
              type="date"
              className="flex-1 border border-gray-300 rounded-xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-green-400 transition"
              required
            />
            <input
              value={time}
              onChange={(e) => setTime(e.target.value)}
              type="time"
              className="flex-1 border border-gray-300 rounded-xl px-6 py-4 focus:outline-none focus:ring-4 focus:ring-green-400 transition"
              required
            />
          </div>

          <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200 shadow-inner">
            <h4 className="font-bold mb-3 text-gray-700 text-right text-lg">آیتم‌ها</h4>
            {cart.items.length > 0 ? (
              <ul className="list-disc pl-6 space-y-2">
                {cart.items.map((i) => (
                  <li key={i.idMeal} className="text-gray-700">
                    {i.strMeal} × {i.quantity}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-gray-500">سبد خرید شما خالی است</p>
            )}
          </div>

          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mt-4 px-8 py-4 bg-green-600 text-white font-bold rounded-2xl shadow-lg hover:bg-green-700 transition"
          >
            ثبت سفارش
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}
