import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';
import { Users, Store, TrendingUp, AlertCircle, CheckCircle, XCircle } from 'lucide-react';

const AdminPanel = () => {
    const [vendors, setVendors] = useState([]);
    const user = JSON.parse(localStorage.getItem('userInfo'));

    useEffect(() => {
        const fetchVendors = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/mgmt/admin/vendors', {
                    headers: { Authorization: `Bearer ${user.token}` }
                });
                setVendors(data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchVendors();
    }, []);

    const handleModerate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/mgmt/admin/vendor/${id}`, { status }, {
                headers: { Authorization: `Bearer ${user.token}` }
            });
            setVendors(vendors.map(v => v._id === id ? { ...v, status } : v));
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-slate-800">Admin Control Center</h1>

            {/* Stats Overview */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: 'Total Users', val: '156', icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
                    { label: 'Active Vendors', val: vendors.length, icon: Store, color: 'text-indigo-600', bg: 'bg-indigo-50' },
                    { label: 'Platform Revenue', val: '$4.2k', icon: TrendingUp, color: 'text-green-600', bg: 'bg-green-50' },
                    { label: 'Pending Approvals', val: vendors.filter(v => v.status === 'pending').length, icon: AlertCircle, color: 'text-amber-600', bg: 'bg-amber-50' }
                ].map((stat, i) => (
                    <div key={i} className={`p-6 rounded-2xl ${stat.bg} border border-white shadow-sm flex flex-col gap-2`}>
                        <stat.icon size={28} className={stat.color} />
                        <p className="text-3xl font-black text-slate-800 mt-2">{stat.val}</p>
                        <p className="text-slate-500 text-sm font-bold uppercase tracking-wider">{stat.label}</p>
                    </div>
                ))}
            </div>

            {/* Vendor Management */}
            <div className="bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden">
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-slate-800 font-sans">Vendor Moderation</h2>
                    <span className="text-xs font-bold text-slate-400 bg-white px-3 py-1 rounded-full shadow-sm">Manage pending and active store owners</span>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-500 text-xs font-black uppercase tracking-widest border-b border-slate-100">
                                <th className="p-6">Store Name</th>
                                <th className="p-6">Owner</th>
                                <th className="p-6">Status</th>
                                <th className="p-6">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-50">
                            {vendors.map(vendor => (
                                <tr key={vendor._id} className="hover:bg-indigo-50/30 transition-colors group">
                                    <td className="p-6">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">{vendor.storeName[0]}</div>
                                            <span className="font-bold text-slate-800">{vendor.storeName}</span>
                                        </div>
                                    </td>
                                    <td className="p-6 text-slate-600 font-medium">
                                        <p>{vendor.userId?.name}</p>
                                        <p className="text-xs opacity-60 italic">{vendor.userId?.email}</p>
                                    </td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter ${vendor.status === 'approved' ? 'bg-green-100 text-green-700' :
                                                vendor.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {vendor.status}
                                        </span>
                                    </td>
                                    <td className="p-6">
                                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button onClick={() => handleModerate(vendor._id, 'approved')} className="p-2 text-green-600 hover:bg-green-100 rounded-lg transition-all" title="Approve"><CheckCircle size={20} /></button>
                                            <button onClick={() => handleModerate(vendor._id, 'rejected')} className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all" title="Reject"><XCircle size={20} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
