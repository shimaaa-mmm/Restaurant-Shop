import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getMealById } from '../api/mealApi'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '../features/cart/cartSlice'

import Card from '@mui/material/Card'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Typography from '@mui/material/Typography'
import CardActionArea from '@mui/material/CardActionArea'

export default function ProductDetail() {
  const { id } = useParams()
  const [meal, setMeal] = useState(null)
  const dispatch = useDispatch()
  const auth = useSelector((s) => s.auth)

  useEffect(() => {
    getMealById(id).then(setMeal)
  }, [id])

  if (!meal) return <p className="text-center mt-20 text-gray-500">در حال بارگذاری...</p>

  function handleAdd() {
    if (!auth.user) {
      alert('برای افزودن باید وارد شوید.')
      return
    }
    dispatch(addToCart(meal))
  }

  return (
    <div className="bg-white rounded-[30px] shadow-xl max-w-[1200px] mx-auto p-12 flex flex-col gap-12" dir="rtl">
      <div className="flex flex-col lg:flex-row gap-12">
        
        {/* ستون چپ: تصویر محصول */}
        <div className="flex-1 flex justify-center items-start">
          <Card sx={{ maxWidth: 500, borderRadius: 5, boxShadow: 10, transition: 'transform 0.3s', '&:hover': { transform: 'scale(1.03)' } }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="350"
                image={meal.strMealThumb}
                alt={meal.strMeal}
                className="rounded-t-[19px]"
              />
              <CardContent>
                <Typography gutterBottom variant="h5" component="div" align="center" className="font-bold text-lg md:text-xl">
                  {meal.strMeal}
                </Typography>
                <Typography variant="body2" color="text.secondary" align="center">
                  {meal.strArea} | {meal.strCategory}
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </div>

        {/* ستون راست: توضیحات و دکمه */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <h2 className="text-[30px] text-left font-bold mb-6 text-gray-800">{meal.strMeal}</h2>
            <p className="text-gray-700 leading-relaxed text-[15px] mb-6 text-left">
              {meal.strInstructions}
            </p>
          </div>
          <div className="flex justify-end">
            <button
              onClick={handleAdd}
              className="w-36 md:w-44 px-6 py-3 bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold rounded-full shadow-lg hover:from-green-500 hover:to-green-700 transition-all duration-300"
            >
              افزودن به سبد
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
