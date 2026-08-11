import React from 'react';
import { Link } from 'react-router-dom';
export default function CategoryCard({ category }) { return <Link to={`/gifts?category=${encodeURIComponent(category.name)}`} className={`category-card ${category.color}`}><span>{category.icon}</span><b>{category.name}</b><small>Explore →</small></Link>; }