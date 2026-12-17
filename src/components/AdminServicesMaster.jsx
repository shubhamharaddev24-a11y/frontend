import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tag,
  Plus,
  Search,
  Filter,
  Edit2,
  Trash2,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Camera,
  Video,
  Palette,
  DollarSign,
  ShieldCheck,
  X,
  Sparkles
} from "lucide-react";
import { serviceService } from "../services";
import ConfirmModal from "./ConfirmModal";
import toast from "../utils/toast";

const AdminServicesMaster = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    if (successMsg) toast.success(successMsg);
  }, [successMsg]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Modal States
  const [showModal, setShowModal] = useState(false);
  const [editingService, setEditingService] = useState(null);
  const [savingService, setSavingService] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deletingService, setDeletingService] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    category: "photography",
    price: 15000,
    minPrice: 10000,
    duration: "Full Day",
    deliveryTime: "5-7 Days",
    description: "",
    isActive: true
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await serviceService.getAllServices({ limit: 100, includeInactive: "true" });
      if (res?.data?.services) {
        setServices(res.data.services);
      }
    } catch (err) {
      console.error(err);
      setError("Failed to load services master catalog.");
    } finally {
      setLoading(false);
    }
  };

  const handleOpenAddModal = () => {
    setEditingService(null);
    setFormData({
      name: "",
      category: "photography",
      price: 15000,
      minPrice: 10000,
      duration: "Full Day",
      deliveryTime: "5-7 Days",
      description: "",
      isActive: true
    });
    setShowModal(true);
  };

  const handleOpenEditModal = (service) => {
    setEditingService(service);
    setFormData({
      name: service.name || "",
      category: service.category || "photography",
      price: service.price || 0,
      minPrice: service.minPrice || Math.round((service.price || 0) * 0.6),
      duration: service.duration || "Full Day",
      deliveryTime: service.deliveryTime || "5-7 Days",
      description: service.description || "",
      isActive: service.isActive !== undefined ? service.isActive : true
    });
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSavingService(true);
    setError("");

    if (!formData.name.trim()) {
      setError("Please provide a service name.");
      setSavingService(false);
      return;
    }

    if (Number(formData.minPrice) > Number(formData.price)) {
      setError("Minimum floor price cannot be greater than the standard price.");
      setSavingService(false);
      return;
    }

    try {
      if (editingService) {
        await serviceService.updateService(editingService._id, formData);
        setSuccessMsg(`"${formData.name}" pricing updated successfully!`);
      } else {
        await serviceService.createService(formData);
        setSuccessMsg(`"${formData.name}" added to Services Master!`);
      }
      setShowModal(false);
      loadServices();
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to save service.");
    } finally {
      setSavingService(false);
    }
  };

  const handleDelete = (id, name) => {
    setDeleteTarget({ id, name });
  };

  const confirmDeleteService = async () => {
    if (!deleteTarget) return;
    setDeletingService(true);
    try {
      await serviceService.deleteService(deleteTarget.id);
      setSuccessMsg(`"${deleteTarget.name}" removed successfully.`);
      setDeleteTarget(null);
      loadServices();
      setTimeout(() => setSuccessMsg(""), 4000);
    } catch (err) {
      console.error(err);
      setError("Failed to delete service.");
    } finally {
      setDeletingService(false);
    }
  };

  // Filtered Services
  const filteredServices = services.filter((srv) => {
    const matchesCategory =
      selectedCategory === "all" ||
      (selectedCategory === "digital"
        ? srv.category === "digital" || srv.category === "printing"
        : srv.category === selectedCategory);
    const matchesSearch =
      srv.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (srv.description && srv.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  // Category Icon helper
  const getCategoryIcon = (category) => {
    switch (category) {
      case "videography":
        return <Video size={14} className="text-amber-500" />;
      case "digital":
        return <Palette size={14} className="text-blue-500" />;
      default:
        return <Camera size={14} className="text-[#76B900]" />;
    }
  };

  // Quick stats
  const photoCount = services.filter((s) => s.category === "photography").length;
  const videoCount = services.filter((s) => s.category === "videography").length;
  const digitalCount = services.filter((s) => s.category === "digital" || s.category === "printing").length;
  const avgPrice = services.length
    ? Math.round(services.reduce((acc, s) => acc + (s.price || 0), 0) / services.length)
    : 0;

  return (
    <div className="space-y-6">
      {/* Top Header Card */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white dark:bg-[#171311] p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-black uppercase tracking-wider text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded">
              Pricing Master & Floor Control
            </span>
          </div>
          <h2 className="text-xl font-black text-[#1E1B4B] dark:text-white mt-1">
            Services & Pricing Master
          </h2>
          <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
            Configure standard prices and minimum budget floors. Clients auto-fetch these rates on photoshoot order booking.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={loadServices}
            disabled={loading}
            className="h-10 px-3.5 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] hover:bg-[#F8FAFC] dark:hover:bg-[#221B17] text-xs font-semibold text-[#1F2937] dark:text-[#94A3B8] flex items-center gap-2 transition-colors"
            title="Refresh Services"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
          <button
            type="button"
            onClick={handleOpenAddModal}
            className="h-10 px-4 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black shadow-md shadow-[#76B900]/20 flex items-center gap-2 transition-all active:scale-95"
          >
            <Plus size={16} />
            <span>Add Service Master</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        <div className="p-4 rounded-2xl bg-white dark:bg-[#171311] border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm space-y-1">
          <div className="text-[11px] font-semibold text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-between">
            <span>Total Catalog Services</span>
            <Tag size={14} className="text-[#76B900]" />
          </div>
          <div className="text-2xl font-black text-[#1E1B4B] dark:text-white">
            {services.length}
          </div>
          <div className="text-[10px] text-[#76B900] font-semibold">100% Dynamic Pricing</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#171311] border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm space-y-1">
          <div className="text-[11px] font-semibold text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-between">
            <span>Photography Shoots</span>
            <Camera size={14} className="text-[#76B900]" />
          </div>
          <div className="text-2xl font-black text-[#1E1B4B] dark:text-white">{photoCount}</div>
          <div className="text-[10px] text-[#1F2937] dark:text-[#94A3B8]">Weddings, Pre-shoots, Events</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#171311] border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm space-y-1">
          <div className="text-[11px] font-semibold text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-between">
            <span>Cinematic & Reels</span>
            <Video size={14} className="text-amber-500" />
          </div>
          <div className="text-2xl font-black text-[#1E1B4B] dark:text-white">{videoCount}</div>
          <div className="text-[10px] text-[#1F2937] dark:text-[#94A3B8]">Drone 4K, Viral Reels, Ads</div>
        </div>

        <div className="p-4 rounded-2xl bg-white dark:bg-[#171311] border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm space-y-1">
          <div className="text-[11px] font-semibold text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-between">
            <span>Avg Catalog Price</span>
            <DollarSign size={14} className="text-[#76B900]" />
          </div>
          <div className="text-2xl font-black text-[#76B900]">₹{avgPrice.toLocaleString()}</div>
          <div className="text-[10px] text-[#1F2937] dark:text-[#94A3B8]">Average base package</div>
        </div>
      </div>

      {/* Alerts */}
      {successMsg && (
        <div className="p-3.5 bg-[#76B900]/10 border border-[#76B900]/30 rounded-xl text-xs text-[#76B900] font-bold flex items-center gap-2">
          <CheckCircle size={16} />
          <span>{successMsg}</span>
        </div>
      )}
      {error && (
        <div className="p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl text-xs text-red-500 font-bold flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Filters and Search Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-[#171311] p-3.5 rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm">
        {/* Search */}
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#334155] dark:text-[#94A3B8]" />
          <input
            type="text"
            placeholder="Search service name, drone, pre-wedding..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-9 pr-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
          />
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: "all", label: `All (${services.length})` },
            { id: "photography", label: `Photography (${photoCount})` },
            { id: "videography", label: `Videography (${videoCount})` },
            { id: "digital", label: `Digital & Print (${digitalCount})` }
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? "bg-[#76B900] text-black font-black shadow-sm"
                  : "bg-[#F8FAFC] dark:bg-[#1F1A17] text-[#1F2937] dark:text-[#94A3B8] border border-[#CBD5E1] dark:border-[#382C24] hover:bg-white dark:hover:bg-[#28221E]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-center gap-2">
            <RefreshCw size={16} className="animate-spin text-[#76B900]" />
            <span>Loading Services & Pricing Master...</span>
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="p-12 text-center text-xs text-[#1F2937] dark:text-[#94A3B8]">
            No services found matching your criteria.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-[#F1F5F9] dark:border-[#262626] bg-[#F8FAFC]/70 dark:bg-[#14100E] text-[11px] font-bold uppercase tracking-wider text-[#1F2937] dark:text-[#94A3B8]">
                  <th className="px-5 py-3.5">Service Name & Scope</th>
                  <th className="px-5 py-3.5">Category</th>
                  <th className="px-5 py-3.5">Standard Price</th>
                  <th className="px-5 py-3.5">Min Budget Floor</th>
                  <th className="px-5 py-3.5">Duration</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#262626] text-xs">
                {filteredServices.map((srv) => (
                  <tr
                    key={srv._id}
                    className="hover:bg-[#F8FAFC] dark:hover:bg-[#1F1A17]/60 transition-colors"
                  >
                    <td className="px-5 py-4">
                      <div className="font-bold text-[#1E1B4B] dark:text-white text-xs">
                        {srv.name}
                      </div>
                      {srv.description && (
                        <div className="text-[11px] text-[#1F2937] dark:text-[#94A3B8] line-clamp-1 mt-0.5">
                          {srv.description}
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider bg-[#F1F5F9] dark:bg-[#221B17] border border-[#CBD5E1] dark:border-[#382C24] text-[#1E1B4B] dark:text-white">
                        {getCategoryIcon(srv.category)}
                        <span>{srv.category}</span>
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="inline-flex items-center gap-1 font-black text-xs text-[#76B900] bg-[#76B900]/10 px-2.5 py-1 rounded-lg border border-[#76B900]/20">
                        <span>₹{(srv.price || 0).toLocaleString()}</span>
                      </div>
                      <div className="text-[10px] text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                        Auto-fills on select
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="font-bold text-xs text-[#1E1B4B] dark:text-white">
                        ₹{(srv.minPrice || Math.round((srv.price || 0) * 0.6)).toLocaleString()}
                      </div>
                      <div className="text-[10px] text-amber-600 dark:text-amber-400">
                        Lowball protection
                      </div>
                    </td>

                    <td className="px-5 py-4 text-[#1F2937] dark:text-[#94A3B8] text-[11px]">
                      <div>{srv.duration || "Full Day"}</div>
                      <div className="text-[10px]">{srv.deliveryTime || "5-7 Days"}</div>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenEditModal(srv)}
                          className="h-8 px-2.5 rounded-lg border border-[#CBD5E1] dark:border-[#382C24] hover:bg-[#76B900]/10 hover:border-[#76B900]/40 text-[#1E1B4B] dark:text-white flex items-center gap-1 text-[11px] font-semibold transition-colors"
                          title="Edit Pricing & Details"
                        >
                          <Edit2 size={12} className="text-[#76B900]" />
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(srv._id, srv.name)}
                          className="h-8 w-8 rounded-lg border border-red-200 dark:border-red-900/40 hover:bg-red-500/10 text-red-500 flex items-center justify-center transition-colors"
                          title="Delete Service"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Service Modal */}
      <AnimatePresence>
        {showModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowModal(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              className="w-full max-w-lg bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-2xl flex flex-col overflow-hidden max-h-[90vh]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9] dark:border-[#262626] shrink-0">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-xl bg-[#76B900]/15 border border-[#76B900]/30 text-[#76B900] flex items-center justify-center font-bold">
                    <Tag size={16} />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-[#1E1B4B] dark:text-white">
                      {editingService ? "Edit Service Master" : "Add Service to Master"}
                    </h3>
                    <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">
                      Set base prices and lowball protection thresholds.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="h-8 w-8 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#221B17] flex items-center justify-center text-[#1F2937] dark:text-neutral-400"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="flex flex-col flex-1 overflow-hidden min-h-0">
                <div className="p-6 space-y-4 overflow-y-auto flex-1 min-h-0">
                  <div>
                    <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                      Service Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Pre-Wedding Shoot (Lonavala / Thane)"
                      className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                        Category
                      </label>
                      <select
                        className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-semibold text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      >
                        <option value="photography">📷 Photography</option>
                        <option value="videography">🎬 Videography</option>
                        <option value="digital">🎨 Digital & Creative</option>
                        <option value="printing">🖨️ Printing & Cards</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                        Standard Duration
                      </label>
                      <select
                        className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                        value={formData.duration}
                        onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      >
                        <option value="Half Day">Half Day (4-5 hrs)</option>
                        <option value="Full Day">Full Day (8-10 hrs)</option>
                        <option value="2 Days">2 Days Coverage</option>
                        <option value="3 Days">3 Days Grand</option>
                        <option value="Custom">Custom Scope</option>
                      </select>
                    </div>
                  </div>

                  {/* Pricing Dual Inputs */}
                  <div className="grid grid-cols-2 gap-3 p-3.5 bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#262626] rounded-xl">
                    <div>
                      <label className="block text-xs font-bold text-[#76B900] mb-1">
                        Standard Price (₹ INR) <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="number"
                        min="500"
                        step="500"
                        placeholder="25000"
                        className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-black text-[#76B900] outline-none focus:border-[#76B900]"
                        value={formData.price}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            price: Number(e.target.value),
                            // Auto-set reasonable minPrice if untouched
                            minPrice:
                              formData.minPrice === 0 || formData.minPrice >= formData.price
                                ? Math.round(Number(e.target.value) * 0.6)
                                : formData.minPrice
                          })
                        }
                        required
                      />
                      <span className="text-[10px] text-[#1F2937] dark:text-[#94A3B8]">
                        Auto-fills when client selects this.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                        Min Floor Price (₹ INR)
                      </label>
                      <input
                        type="number"
                        min="500"
                        step="500"
                        placeholder="15000"
                        className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-bold text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                        value={formData.minPrice}
                        onChange={(e) =>
                          setFormData({ ...formData, minPrice: Number(e.target.value) })
                        }
                      />
                      <span className="text-[10px] text-[#1F2937] dark:text-[#94A3B8]">
                        Blocks unprofitable lowball offers.
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                      Turnaround / Delivery Time
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 5-7 Days or 48 Hours"
                      className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                      value={formData.deliveryTime}
                      onChange={(e) => setFormData({ ...formData, deliveryTime: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                      Description & Deliverables Summary
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Outline deliverables, camera gear, retouched photo counts..."
                      className="w-full p-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900] resize-none"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                  </div>
                </div>

                <div className="px-6 py-4 border-t border-[#F1F5F9] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#14100E] shrink-0 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="px-5 h-11 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] text-xs font-semibold text-[#1F2937] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#221B17]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={savingService}
                    className="flex-1 h-11 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black shadow-md shadow-[#76B900]/20 flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-50"
                  >
                    {savingService ? (
                      <>
                        <RefreshCw size={14} className="animate-spin" />
                        <span>Saving Service...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} />
                        <span>{editingService ? "Update Service Pricing" : "Save to Master"}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <ConfirmModal
        isOpen={Boolean(deleteTarget)}
        title="Remove Service from Master"
        message={deleteTarget ? `Are you sure you want to remove "${deleteTarget.name}" from the services master?` : ""}
        confirmLabel="Remove Service"
        variant="danger"
        loading={deletingService}
        onConfirm={confirmDeleteService}
        onCancel={() => setDeleteTarget(null)}
      />
    </div>
  );
};

export default AdminServicesMaster;
