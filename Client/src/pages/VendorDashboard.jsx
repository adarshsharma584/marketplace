import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Plus, Package, DollarSign, List, Trash2, Edit, TrendingUp, BarChart3, Settings, Eye } from 'lucide-react';
import { useSelector } from 'react-redux';

const VendorDashboard = () => {
    const [products, setProducts] = useState([]);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', category: '', stock: '', description: '', imageUrl: '' });
    const { user } = useSelector((state) => state.auth);

    useEffect(() => {
        if (user) fetchVendorProducts();
    }, [user]);

    const fetchVendorProducts = async () => {
        try {
            const { data } = await axios.get(`http://localhost:5000/api/products`);
            const vendorProducts = data.filter(p => p.vendorId?._id === user.vendorId || p.vendorId === user.vendorId || p.vendorId === user._id);
            setProducts(vendorProducts);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/products', { ...newProduct, vendorId: user.vendorId || user._id }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setShowAddForm(false);
            setNewProduct({ name: '', price: '', category: '', stock: '', description: '', imageUrl: '' });
            fetchVendorProducts();
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-10 py-6">
            <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-4xl font-black text-slate-900 tracking-tight">Vendor Command Center</h1>
                    <p className="text-slate-500 font-medium">Manage your products, track sales, and grow your business.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none p-3 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 transition-all"><Settings size={20} /></button>
                    <button
                        onClick={() => setShowAddForm(!showAddForm)}
                        className="flex-1 md:flex-none bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
                    >
                        <Plus size={20} /> {showAddForm ? 'Cancel' : 'List New Product'}
                    </button>
                </div>
            </header>

            {/* Performance Analytics Simulation */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100 relative overflow-hidden">
                    <div className="flex justify-between items-center mb-10">
                        <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2"><TrendingUp className="text-indigo-600" /> Sales Velocity</h3>
                        <select className="bg-slate-50 border-none rounded-lg text-sm font-bold text-slate-500 px-3 py-1 outline-none">
                            <option>Last 30 Days</option>
                            <option>Last 7 Days</option>
                        </select>
                    </div>

                    <div className="h-48 flex items-end gap-2 md:gap-4 justify-between group">
                        {[40, 60, 45, 90, 65, 80, 55, 100, 75, 85, 45, 95].map((h, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2 group/bar">
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${h}%` }}
                                    className="w-full bg-indigo-50 rounded-t-lg group-hover/bar:bg-indigo-600 transition-colors relative"
                                >
                                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity whitespace-nowrap">${h * 12}</div>
                                </motion.div>
                                <span className="text-[10px] font-bold text-slate-400">D{i + 1}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="space-y-6">
                    {[
                        { label: 'Revenue', val: '$12,450', icon: DollarSign, color: 'indigo' },
                        { label: 'Orders', val: '156', icon: List, color: 'blue' },
                        { label: 'Visitors', val: '4.2k', icon: Eye, color: 'purple' }
                    ].map((stat, i) => (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-4 hover:shadow-md transition-shadow">
                            <div className={`p-4 rounded-2xl bg-${stat.color}-50 text-${stat.color}-600`}><stat.icon size={24} /></div>
                            <div>
                                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">{stat.label}</p>
                                <p className="text-2xl font-black text-slate-800">{stat.val}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {showAddForm && (
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white p-10 rounded-3xl shadow-2xl border border-slate-100 max-w-4xl mx-auto relative z-20">
                    <h2 className="text-2xl font-black mb-8 text-slate-800 flex items-center gap-3">
                        <span className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white text-sm">1</span>
                        Tell us about your product
                    </h2>
                    <form onSubmit={handleAddProduct} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Product Title</label>
                            <input className="w-full p-4 rounded-xl bg-slate-50 border-none mt-2 focus:ring-2 focus:ring-indigo-500 outline-none font-medium" placeholder="Premium Leather Wallet" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} required />
                        </div>
                        <div>
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Price ($)</label>
                            <input type="number" step="0.01" className="w-full p-4 rounded-xl bg-slate-50 border-none mt-2 focus:ring-2 focus:ring-indigo-500 outline-none font-medium" placeholder="49.99" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} required />
                        </div>
                        <div>
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Inventory (Stock)</label>
                            <input type="number" className="w-full p-4 rounded-xl bg-slate-50 border-none mt-2 focus:ring-2 focus:ring-indigo-500 outline-none font-medium" placeholder="100" value={newProduct.stock} onChange={e => setNewProduct({ ...newProduct, stock: e.target.value })} required />
                        </div>
                        <div>
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                            <select className="w-full p-4 rounded-xl bg-slate-50 border-none mt-2 focus:ring-2 focus:ring-indigo-500 outline-none font-medium" value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} required>
                                <option value="">Select Category</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Fashion">Fashion</option>
                                <option value="Home">Home</option>
                                <option value="Accessories">Accessories</option>
                            </select>
                        </div>
                        <div>
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Image URL</label>
                            <input className="w-full p-4 rounded-xl bg-slate-50 border-none mt-2 focus:ring-2 focus:ring-indigo-500 outline-none font-medium" placeholder="https://..." value={newProduct.imageUrl} onChange={e => setNewProduct({ ...newProduct, imageUrl: e.target.value })} required />
                        </div>
                        <div className="md:col-span-2">
                            <label className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">Product Description</label>
                            <textarea className="w-full p-4 rounded-xl bg-slate-50 border-none mt-2 focus:ring-2 focus:ring-indigo-500 outline-none h-32 font-medium" placeholder="Share the story and features of your product..." value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} required />
                        </div>
                        <div className="md:col-span-2 mt-4">
                            <button type="submit" className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-white hover:text-indigo-600 hover:ring-2 hover:ring-indigo-600 transition-all shadow-xl shadow-indigo-100">Publish Product</button>
                        </div>
                    </form>
                </motion.div>
            )}

            {/* Premium Product Table */}
            <div className="bg-white rounded-[32px] shadow-sm border border-slate-100 overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex items-center justify-between">
                    <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2"><BarChart3 className="text-indigo-600" /> Inventory Management</h3>
                    <div className="flex bg-slate-100 p-1 rounded-xl">
                        <button className="px-4 py-2 bg-white rounded-lg shadow-sm text-xs font-bold text-indigo-600">All Products</button>
                        <button className="px-4 py-2 rounded-lg text-xs font-bold text-slate-500 hover:text-indigo-600">Out of Stock</button>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-50/50 text-slate-400 text-[10px] font-black uppercase tracking-[0.2em]">
                                <th className="p-8">Details</th>
                                <th className="p-8">Category</th>
                                <th className="p-8">Price</th>
                                <th className="p-8">Status</th>
                                <th className="p-8 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.length > 0 ? products.map(product => (
                                <tr key={product._id} className="group border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                                    <td className="p-8">
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 bg-slate-100 rounded-xl overflow-hidden shadow-inner">
                                                <img src={product.imageUrl || 'https://via.placeholder.com/100'} alt="" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-slate-800 text-lg">{product.name}</p>
                                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">SKU: {product._id.slice(-6)}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="p-8"><span className="bg-slate-100 px-4 py-2 rounded-xl text-xs font-black text-slate-500">{product.category}</span></td>
                                    <td className="p-8 font-black text-indigo-600 text-xl">${product.price}</td>
                                    <td className="p-8">
                                        <div className="flex items-center gap-2">
                                            <div className={`w-2 h-2 rounded-full ${product.stock > 10 ? 'bg-green-500' : 'bg-orange-500'}`} />
                                            <span className="text-sm font-bold text-slate-600">{product.stock} in stock</span>
                                        </div>
                                    </td>
                                    <td className="p-8">
                                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-indigo-600 hover:border-indigo-100 rounded-xl shadow-sm transition-all"><Edit size={18} /></button>
                                            <button className="p-3 bg-white border border-slate-100 text-slate-400 hover:text-red-600 hover:border-red-100 rounded-xl shadow-sm transition-all"><Trash2 size={18} /></button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="5" className="p-20 text-center">
                                        <Package size={48} className="mx-auto text-slate-200 mb-4" />
                                        <p className="text-slate-400 font-bold">No products listed yet.</p>
                                        <button onClick={() => setShowAddForm(true)} className="mt-4 text-indigo-600 font-black hover:underline">List your first product</button>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default VendorDashboard;
