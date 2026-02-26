import React from 'react'
import './Header1.css'
import banner from '../../assets/banner.png'

const Header1 = () => {
  return (
    <section
      className="promo"
      style={{ backgroundImage: `url(${banner})` }}
    >
      <div className="promo-overlay">
        <h2>Introducing Our New Menu Additions!</h2>
        <p>
          Explore exciting new dishes, crafted with the freshest ingredients
          and authentic Nigerian flavors. Limited time offer!
        </p>
        <button>Discover what's new</button>
      </div>
    </section>
  )
}

export default Header1