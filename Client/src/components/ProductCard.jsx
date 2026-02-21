import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/slices/cartSlice';

const ProductCard = ({ product, index }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -10 }}
            className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-slate-100 relative"
        >
            <div className="h-64 bg-slate-100 overflow-hidden relative">
                <img
                    src={product.imageUrl || 'https://via.placeholder.com/400'}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={(e) => {
                            e.preventDefault();
                            dispatch(addToCart({ ...product, quantity: 1 }));
                            navigate('/cart');
                        }}
                        className="bg-white p-2 rounded-full shadow-lg hover:text-indigo-600 transition-colors"
                        title="Add to Cart"
                    >
                        <ShoppingCart size={20} />
                    </button>
                    <Link
                        to={`/product/${product._id}`}
                        className="bg-white p-2 rounded-full shadow-lg hover:text-indigo-600 transition-colors"
                        title="View Details"
                    >
                        <Eye size={20} />
                    </Link>
                </div>
                <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider text-indigo-600 shadow-sm">
                        {product.category}
                    </span>
                </div>
            </div>
            <div className="p-6">
                <div className="flex items-center gap-1 text-amber-400 mb-2">
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" />
                    <Star size={14} fill="currentColor" className="text-slate-200" />
                    <span className="text-slate-400 text-xs ml-1">(42)</span>
                </div>
                <Link to={`/product/${product._id}`}>
                    <h3 className="font-bold text-lg mb-1 group-hover:text-indigo-600 transition-colors truncate">
                        {product.name}
                    </h3>
                </Link>
                <p className="text-slate-500 text-sm mb-4 line-clamp-1">{product.description}</p>
                <div className="flex items-center justify-between">
                    <span className="text-2xl font-black text-slate-900">${product.price}</span>
                    <button
                        onClick={() => dispatch(addToCart({ ...product, quantity: 1 }))}
                        className="text-xs font-bold text-indigo-600 hover:bg-indigo-50 px-3 py-1 rounded-full transition-colors"
                    >
                        Add to Bag
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default ProductCard;
