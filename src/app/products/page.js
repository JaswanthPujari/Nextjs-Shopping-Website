"use client";

import PrimeDealsSection from "../components/PrimeDealsSection"
import AllProductsSection from "../components/AllProductsSection";
import './page.css'
import ProtectedRoute from "../components/ProtectedRoute";
export default function Products() {
return(
     <ProtectedRoute>
    <div className="product-sections">
      <PrimeDealsSection />
      <AllProductsSection />
    </div>
  </ProtectedRoute>
)
}
