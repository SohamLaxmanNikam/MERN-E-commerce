import { Navigate, Route, Routes } from "react-router-dom";
import SignUpPage from "./pages/SignUpPage";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import Navbar from "./components/Navbar";
import { Toaster } from "react-hot-toast";
import { useUserStore } from "./store/useUserStore";
import { useEffect } from "react";
import LoadingSpinner from "./components/LoadingSpinner";
import AdminPage from "./pages/AdminPage";
import CategoryPage from "./pages/CategoryPage";
import CartPage from "./pages/CartPage";
import { useCartStore } from "./store/useCartStore";
import { get } from "mongoose";
import PurchaseSuccessPage from "./pages/PurchaseSuccessPage"
import PurchaseCancelPage from "./pages/PurchaseCancelPage"

function App() {

  const {user, checkAuth, checkingAuth} = useUserStore();
  const { getCartItems } = useCartStore()


  useEffect(()=>{
    checkAuth();

  },[checkAuth]);

  useEffect(()=>{
    if(!user) return; 
      getCartItems()
  },[getCartItems, user] )

  if(checkingAuth) return <LoadingSpinner/>


  return (
    <div className="w-screen min-h-screen bg-gray-900 text-white relative overflow-hidden">

      {/* Fullscreen radial gradient background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(16,185,129,0.3)_0%,_rgba(10,80,60,0.2)_45%,_rgba(0,0,0,0.1)_100%)] pointer-events-none z-0" />

      {/* Foreground content */}
      <div className="relative z-50 pt-20">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/signup" element={!user ? <SignUpPage /> :<Navigate to='/'/>} />
          <Route path="/login" element={!user ? <LoginPage/> : <Navigate to='/' />} />
          <Route path="/secret-dashboard"  element={user?.role === "admin" ? <AdminPage/> : <Navigate to='/'/>}/>
          <Route path="/category/:category"  element={<CategoryPage/>}/>
          <Route path="/cart" element={ user ? <CartPage/> : <Navigate to="/login"/>}/>
          <Route path="/purchase-success" element={ user ? <PurchaseSuccessPage/> : <Navigate to="/login"/>}/>
          <Route path="/purchase-cancel" element={ user ? <PurchaseCancelPage/> : <Navigate to="/login"/>}/>
        </Routes>
      </div>
      <Toaster/>
    </div>
  );
}

export default App;
