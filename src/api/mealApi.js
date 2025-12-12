import axios from 'axios'

const BASE = 'https://www.themealdb.com/api/json/v1/1'

export async function searchMeals(q = '') {
  const url = q ? `${BASE}/search.php?s=${encodeURIComponent(q)}` : `${BASE}/search.php?f=a`
  const res = await axios.get(url)
  return res.data.meals || []
}

export async function getMealById(id) {
  const res = await axios.get(`${BASE}/lookup.php?i=${id}`)
  return (res.data.meals && res.data.meals[0]) || null
}

export async function getCategories() {
  const res = await axios.get(`${BASE}/categories.php`)
  return res.data.categories || []
}

export async function filterByCategory(cat) {
  const res = await axios.get(`${BASE}/filter.php?c=${encodeURIComponent(cat)}`)
  return res.data.meals || []
}
