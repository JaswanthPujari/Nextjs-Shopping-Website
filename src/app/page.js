"use client";

import Link from "next/link";
import ProtectedRoute from "./components/ProtectedRoute";

import styles from "./page.module.css"; //  correct import

const Home = () => {
  return (
    <ProtectedRoute>
    <div className={styles['home-container']}>
      <div className={styles['home-content']}>
        <h1 className={styles['home-heading']}>
          Clothes That Get YOU Noticed
        </h1>

        <p className={styles['home-description']}>
          Fashion is part of the daily air and it does not quite help that it
          changes all the time.
        </p>

        <Link href="/products">
          <button className={styles['shop-now-button']}>
            Shop Now
          </button>
        </Link>
      </div>

      <img
        src="https://assets.ccbp.in/frontend/react-js/nxt-trendz-home-img.png"
        alt="clothes that get you noticed"
        width="400"
      />
    </div>
    </ProtectedRoute>
  )
};

export default Home;
