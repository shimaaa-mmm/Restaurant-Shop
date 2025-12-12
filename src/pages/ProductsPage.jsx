import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchMeals,
  fetchCategories,
  filterCategory,
} from "../features/meals/mealSlice";
import { addToCart } from "../features/cart/cartSlice";
import { Link } from "react-router-dom";

import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import CardMedia from "@mui/material/CardMedia";
import CardContent from "@mui/material/CardContent";
import CardActions from "@mui/material/CardActions";
import Collapse from "@mui/material/Collapse";
import Avatar from "@mui/material/Avatar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Popover from "@mui/material/Popover";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";

import { red } from "@mui/material/colors";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import FacebookIcon from "@mui/icons-material/Facebook";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import { styled } from "@mui/material/styles";

// Styled component برای اکشن باز شدن کارت
const ExpandMore = styled((props) => {
  const { expand, ...other } = props;
  return <IconButton {...other} />;
})(({ theme, expand }) => ({
  marginLeft: "auto",
  transform: !expand ? "rotate(0deg)" : "rotate(180deg)",
  transition: theme.transitions.create("transform", {
    duration: theme.transitions.duration.shortest,
  }),
}));

function MealCard({
  meal,
  handleAdd,
  handlePopoverOpen,
  open,
  anchorEl,
  popoverMealId,
  handlePopoverClose,
  expandedId,
  setExpandedId,
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleExpandClick = () => {
    setExpandedId(expandedId === meal.idMeal ? null : meal.idMeal);
  };

  return (
    <Card
      sx={{
        maxWidth: 345,
        borderRadius: 3,
        boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
        opacity: show ? 1 : 0,
        transform: show ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.6s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 16px 40px rgba(0,0,0,0.25)",
        },
      }}
    >
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }}>
            {meal.strMeal ? meal.strMeal.charAt(0) : "M"}
          </Avatar>
        }
        action={
          <IconButton
            aria-label="settings"
            onClick={(e) => handlePopoverOpen(e, meal.idMeal)}
          >
            <MoreVertIcon />
          </IconButton>
        }
        title={
          <Typography
            sx={{
              fontWeight: "bold",
              fontSize: "1.05rem",
              background: "linear-gradient(90deg, #4ade80, #22d3ee, #3b82f6)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {meal.strMeal}
          </Typography>
        }
        subheader={meal.strCategory}
      />

      <Popover
        open={open && popoverMealId === meal.idMeal}
        anchorEl={anchorEl}
        onClose={handlePopoverClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <List>
          <ListItem button>
            <ListItemIcon>
              <FacebookIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Facebook" />
          </ListItem>
          <ListItem button>
            <ListItemIcon>
              <TwitterIcon color="primary" />
            </ListItemIcon>
            <ListItemText primary="Twitter" />
          </ListItem>
          <ListItem button>
            <ListItemIcon>
              <InstagramIcon color="secondary" />
            </ListItemIcon>
            <ListItemText primary="Instagram" />
          </ListItem>
        </List>
      </Popover>

      <CardMedia
        component="img"
        height="200"
        image={meal.strMealThumb}
        alt={meal.strMeal}
        sx={{
          transition: "transform 0.5s",
          "&:hover": { transform: "scale(1.07)" },
        }}
      />

      <CardContent>
        <Typography variant="body2" color="text.secondary" className="text-sm">
          {meal.strInstructions
            ? meal.strInstructions.slice(0, 100) + "..."
            : "No description available."}
        </Typography>
      </CardContent>

      <CardActions className="flex justify-end gap-3 py-2 px-3">
        <button
          onClick={() => handleAdd(meal)}
          className="px-4 py-2 rounded-md text-white font-semibold bg-gradient-to-r from-blue-500 to-green-400 hover:from-green-400 hover:to-blue-500 transition-all duration-300"
        >
          افزودن به سبد
        </button>
        <Link
          to={`/product/${meal.idMeal}`}
          className="px-4 py-2 rounded-md border border-gray-300 bg-gray-100 hover:bg-gray-200 transition-all duration-300"
        >
          جزئیات
        </Link>
      </CardActions>

      <Collapse in={expandedId === meal.idMeal} timeout="auto" unmountOnExit>
        <CardContent>
          <Typography variant="body2" className="text-sm text-gray-700">
            {meal.strInstructions
              ? meal.strInstructions.slice(0, 150) + "..."
              : "No description available."}
          </Typography>
        </CardContent>
      </Collapse>
    </Card>
  );
}

function MiddleParallaxDiagonal({ imageUrl, title }) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="relative my-10 overflow-hidden h-80 w-full">
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-300"
        style={{
          backgroundImage: `url('${imageUrl}')`,
          backgroundPositionY: `${scrollY * 0.3}px`,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
        }}
      />
      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
        <h2 className="text-white text-3xl md:text-4xl font-bold text-center px-4">
          {title}
        </h2>
      </div>
    </div>
  );
}

export default function ProductsPage() {
  const dispatch = useDispatch();
  const meals = useSelector((s) => s.meals.items);
  const categories = useSelector((s) => s.meals.categories);
  const status = useSelector((s) => s.meals.status);
  const auth = useSelector((s) => s.auth);

  const [q, setQ] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [expandedId, setExpandedId] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [popoverMealId, setPopoverMealId] = useState(null);

  useEffect(() => {
    dispatch(fetchMeals());
    dispatch(fetchCategories());
  }, [dispatch]);

  const handleSearch = (e) => {
    e.preventDefault();
    dispatch(fetchMeals(q));
  };

  const handleAdd = (item) => {
    if (!auth.user) {
      alert("برای افزودن به سبد باید وارد شوید.");
      return;
    }
    dispatch(addToCart(item));
  };

  const handleCategoryChange = (e) => {
    const cat = e.target.value;
    setSelectedCategory(cat);
    if (cat) dispatch(filterCategory(cat));
    else dispatch(fetchMeals());
  };

  const handlePopoverOpen = (event, mealId) => {
    setAnchorEl(event.currentTarget);
    setPopoverMealId(mealId);
  };

  const handlePopoverClose = () => {
    setAnchorEl(null);
    setPopoverMealId(null);
  };

  const open = Boolean(anchorEl);

  return (
    <div className="px-4 md:px-8 lg:px-16 py-6">
      {/* جستجو و دسته‌بندی */}
      <div className="flex flex-col md:flex-row gap-4 mb-8 items-center justify-between">
        <form onSubmit={handleSearch} className="relative w-full max-w-sm">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            type="search"
            placeholder="جستجوی محصول"
            className="w-full border border-gray-300 text-right rounded-full px-4 py-2 pr-12 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          />
          <button
            type="submit"
            className="absolute right-1 top-1 bottom-1 px-4 bg-green-500 text-white rounded-full hover:bg-green-600 transition"
          >
            🔍
          </button>
        </form>

        <select
          value={selectedCategory}
          onChange={handleCategoryChange}
          className="border rounded-md px-4 py-2 shadow-sm hover:shadow-md transition"
        >
          <option value="">همه دسته‌ها</option>
          {categories.map((c) => (
            <option key={c.idCategory} value={c.strCategory}>
              {c.strCategory}
            </option>
          ))}
        </select>
      </div>

      {status === "loading" && (
        <p className="text-center text-gray-500">در حال بارگذاری...</p>
      )}

      {/* کارت‌ها */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {meals.map((m) => (
          <MealCard
            key={m.idMeal}
            meal={m}
            handleAdd={handleAdd}
            handlePopoverOpen={handlePopoverOpen}
            handlePopoverClose={handlePopoverClose}
            open={open}
            anchorEl={anchorEl}
            popoverMealId={popoverMealId}
            expandedId={expandedId}
            setExpandedId={setExpandedId}
          />
        ))}
      </div>

      {/* پارالاکس وسط صفحه */}
      {meals.length > 6 && (
        <MiddleParallaxDiagonal
          imageUrl="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=1950&q=80"
          title="تجربه خوشمزه‌ترین‌ها"
        />
      )}
    </div>
  );
}
