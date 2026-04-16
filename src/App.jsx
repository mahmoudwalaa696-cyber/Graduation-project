import {
  createBrowserRouter,
  createRoutesFromElements,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";

import Home from "./Compoeants/pages/Home";
import Cart from "./Compoeants/pages/Cart";
import NavBar from "./Compoeants/pages/NavBar";
import Footer from "./Compoeants/pages/Footer";
import FavoriteCart from "./Compoeants/pages/FavoriteCart";
import Men from "./Compoeants/Men";
import Women from "./Compoeants/Women";
import Electronics from "./Compoeants/Electronics";
import Banner from "./Compoeants/Banner";
import SearchResult from "./Compoeants/SearchResult";
import Register from "./services/Register";
import Sign from "./services/Sign";
import SearchPage from "./Compoeants/pages/SearchPage";

import { useSelector } from "react-redux";
import { useEffect } from "react";
import ThemeToggleButton from "./Compoeants/ThemeToggleButton";
import HomeFloatingButton from "./Compoeants/HomeFloatingButton";

const Layout1 = () => (
  <>
    <NavBar />
    <Banner />
    <Outlet />
    <Footer />
     <HomeFloatingButton/>
  </>
);

const Layout2 = () => (
  <>
    <NavBar />
    <Outlet />
    <Footer />
     <HomeFloatingButton/>
  </>
);

const router = createBrowserRouter(
  createRoutesFromElements(
   
      <Route>
        
      <Route path="/sign" element={<Sign />} />
      <Route path="/register" element={<Register />} />

      <Route element={<Layout1 />}>
        <Route path="/" element={<Home />} />
      </Route>

      <Route element={<Layout2 />}>
        <Route path="electronics" element={<Electronics />} />
        <Route path="men" element={<Men />} />
        <Route path="women" element={<Women />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/search" element={<SearchResult />} />
        <Route path="/favoriteCart" element={<FavoriteCart />} />
        <Route path="/search-page" element={<SearchPage />} />
      </Route>
    </Route>

  )
);

const App = () => {
  const Theme_Select =useSelector((state)=> state.theme.mode)

  useEffect(() => {
    if (Theme_Select === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [Theme_Select]);

  return (
    <>
      <RouterProvider router={router} />
 
      <ThemeToggleButton/>
    </>
  );

};

export default App;