"use client";
import './index.css'
import Cookies from 'js-cookie';
import { useRouter } from 'next/navigation';
import Link from "next/link";
import { useCart } from '@/app/context/cartContext';

const Navbar = () => {
  const router=useRouter()
  const logout=()=>{
Cookies.remove('jwt_token')
router.push('/login')
  }
const value=useCart()
const {cartList}=value
  return (
    <nav  className="nav2">
 <img src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-logo-img.png" alt="logo" className='im1'/>

 <div className='s2'>
      <Link href="/" className='subnav'>Home</Link> 
      <Link href="/products" className='subnav'>Products</Link> 
      <Link href="/cart" className='subnav'>Cart
      {cartList.length>0?
      <span className='cartl'>{cartList.length}</span>:''}
      </Link>
      <button type='button' onClick={logout} className='logout-button'>Logout</button>
  
  </div>
    </nav>
  );
};

export default Navbar;
