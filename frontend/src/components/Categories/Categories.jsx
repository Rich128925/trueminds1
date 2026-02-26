import React from 'react'
import './Categories.css'
import { food_list } from '../../assets/assets'

const Categories = () => {
  return (
    <section className="categories">
      <h2>Popular Categories</h2>

      <div className="categories-grid">
        {food_list.map((item) => (
          <div className="category-card" key={item.id}>
            <div className="category-image">
              <img src={item.image} alt={item.title} />
            </div>
            <p className="category-title">{item.category}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Categories
