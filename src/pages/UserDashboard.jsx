import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  ShoppingBag,
  PlusCircle,
  Camera,
  Briefcase,
  DollarSign,
  Clock,
  MapPin,
  Calendar,
  CheckCircle,
  AlertCircle,
  Phone,
  MessageCircle,
  LogOut,
  Search,
  Bell,
  ChevronDown,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  RefreshCw,
  Sparkles,
  Settings,
  CreditCard,
  UserCheck,
  HelpCircle,
  ArrowUpRight,
  Filter,
  Eye,
  X,
  Menu,
  ShieldCheck,
  Check,
  Wallet,
  Send,
  ArrowRight,
  Receipt,
  FileText,
  Lock,
  Users,
  Inbox,
  ListTodo,
  FileCode,
  Trash2,
  UserPlus,
  Sliders,
  Paperclip,
  ExternalLink,
  Tag,
  Video,
  Globe,
  Palette,
  Zap
} from "lucide-react";
import { bookingService, authService, leadService, taskService, serviceService } from "../services";
import AdminWorkspaceContent from "../components/AdminWorkspaceContent";
import { loadRazorpayScript } from "../utils/loadRazorpay";
import ThemeToggle from "../components/ThemeToggle";
import ConfirmModal from "../components/ConfirmModal";
import toast from "../utils/toast";

// Helper component for live real-time countdown timer
const OrderCountdown = ({ expiresAt, onExpired }) => {
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0, isExpired: false });

  useEffect(() => {
    const calculateTime = () => {
      const diff = new Date(expiresAt).getTime() - Date.now();
      if (diff <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0, isExpired: true });
        if (onExpired) onExpired();
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      setTimeLeft({ hours, minutes, seconds, isExpired: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [expiresAt]);

  if (timeLeft.isExpired) {
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-rose-50 dark:bg-rose-950/40 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 dark:text-rose-400 border border-rose-200 dark:border-rose-800/40">
        <Clock size={11} />
        <span>Expired</span>
      </span>
    );
  }

  const isUrgent = timeLeft.hours < 6;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold font-mono tracking-tight transition-colors ${
        isUrgent
          ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 animate-pulse"
          : "bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-200 dark:border-indigo-800/40"
      }`}
    >
      <Clock size={11} className={isUrgent ? "text-amber-600" : "text-indigo-600"} />
      <span>
        {String(timeLeft.hours).padStart(2, "0")}h {String(timeLeft.minutes).padStart(2, "0")}m left
      </span>
    </span>
  );
};


// Animated Circular Progress Gauge for Creator Quality & Trust
const CircularTrustGauge = ({ percentage, label, color, textColor, size = "md", delay = 0 }) => {
  const radius = size === "lg" ? 34 : 28;
  const strokeWidth = size === "lg" ? 5 : 4;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference - (percentage / 100) * circumference;
  const dim = size === "lg" ? "h-24 w-24" : "h-20 w-20";

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      whileInView={{ scale: 1, opacity: 1 }}
      viewport={{ once: false, amount: 0.3 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.08 }}
      className={`relative ${dim} rounded-full flex flex-col items-center justify-center text-center p-1 cursor-default group transition-transform`}
    >
      <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 80 80">
        {/* Background track */}
        <circle
          cx="40"
          cy="40"
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-stone-200 dark:text-stone-800"
        />
        {/* Animated Progress Ring */}
        <motion.circle
          cx="40"
          cy="40"
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          whileInView={{ strokeDashoffset: strokeOffset }}
          viewport={{ once: false, amount: 0.3 }}
          transition={{ duration: 1.4, delay: delay + 0.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ filter: `drop-shadow(0 0 4px ${color}60)` }}
        />
      </svg>
      {/* Center Values */}
      <div className="relative z-10 flex flex-col items-center leading-tight">
        <span className={`font-black ${size === "lg" ? "text-base" : "text-sm"} ${textColor}`}>
          {percentage}%
        </span>
        <span className="text-[9px] font-semibold text-[#1F2937] dark:text-neutral-300">
          {label}
        </span>
      </div>
    </motion.div>
  );
};

const UserDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(null);

  // Active Perspective Mode: "creator" (Earn Money) vs "client" (Book Shoots)
  const [dashboardMode, setDashboardMode] = useState("creator");

  // Active Menu View
  // Creator: "dashboard", "marketplace", "my-gigs", "earnings"
  // Client: "client-dashboard", "my-orders", "marketplace", "invoices"
  const [activeMenu, setActiveMenu] = useState("dashboard");

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Trigger bottom-right green toast on every validation error or success message
  useEffect(() => {
    if (successMsg) toast.success(successMsg);
  }, [successMsg]);

  useEffect(() => {
    if (error) toast.error(error);
  }, [error]);

  // Data states
  const [availableOrders, setAvailableOrders] = useState([]);
  const [filterCategory, setFilterCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  // Sub-filter tabs inside dedicated pages
  const [myGigsStatusFilter, setMyGigsStatusFilter] = useState("all"); // all, active, completed
  const [clientOrdersFilter, setClientOrdersFilter] = useState("all"); // all, open, claimed, completed, cancelled
  const [marketplaceSort, setMarketplaceSort] = useState("expiring"); // expiring, highest, lowest

  // Claim modal state
  const [selectedOrderToClaim, setSelectedOrderToClaim] = useState(null);
  const [claiming, setClaiming] = useState(false);
  const [claimedOrderDetails, setClaimedOrderDetails] = useState(null);

  // Photographer Claimed Orders
  const [myClaimedOrders, setMyClaimedOrders] = useState([]);
  const [freelancerStats, setFreelancerStats] = useState({ totalClaimed: 0, completedCount: 0, totalEarnings: 0 });

  // Client Posted Orders
  const [myClientOrders, setMyClientOrders] = useState([]);

  // Customer Payment Modal State (Advance / Balance)
  const [paymentModalOrder, setPaymentModalOrder] = useState(null);
  const [paymentForm, setPaymentForm] = useState({
    type: "advance",
    amount: 0,
    method: "upi_manual",
    referenceId: ""
  });
  const [submittingPayment, setSubmittingPayment] = useState(false);

  // Creator Payout Profile State
  const [payoutProfile, setPayoutProfile] = useState({
    upiId: user?.payoutDetails?.upiId || "",
    accountHolderName: user?.payoutDetails?.accountHolderName || "",
    accountNumber: user?.payoutDetails?.accountNumber || "",
    ifscCode: user?.payoutDetails?.ifscCode || ""
  });
  const [savingPayoutProfile, setSavingPayoutProfile] = useState(false);

  // Reusable Branded Confirmation Modal State
  const [confirmDialog, setConfirmDialog] = useState(null);
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [receiptModalOrder, setReceiptModalOrder] = useState(null);

  // Post Order Form State
  const [postFormData, setPostFormData] = useState({
    title: "",
    eventType: "pre-wedding",
    eventDate: "",
    eventLocation: "",
    eventDuration: "Full Day",
    guestCount: 2,
    budget: 15000,
    expiryHours: 24,
    message: ""
  });
  const [postingOrder, setPostingOrder] = useState(false);
  const [showPostModal, setShowPostModal] = useState(false);

  // Dynamic Services Master & Pricing
  const [catalogServices, setCatalogServices] = useState([]);
  const [selectedCatalogService, setSelectedCatalogService] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await serviceService.getAllServices({ limit: 100 });
        if (res?.data?.services && res.data.services.length > 0) {
          setCatalogServices(res.data.services);
          const initialMatch =
            res.data.services.find((s) => s.name.toLowerCase().includes("pre-wedding")) ||
            res.data.services[0];
          if (initialMatch) {
            setSelectedCatalogService(initialMatch);
            setPostFormData((prev) => ({
              ...prev,
              eventType: initialMatch.name,
              budget: initialMatch.price || 25000,
              eventDuration: initialMatch.duration || "Full Day"
            }));
          }
        }
      } catch (err) {
        console.error("Failed to load catalog services:", err);
      }
    };
    fetchServices();
  }, []);

  const calculatePackagePrice = (service, duration) => {
    if (!service) return 0;
    const basePrice = Number(service.price || 0);
    const cat = (service.category || "photography").toLowerCase();
    const isShootCategory = cat === "photography" || cat === "videography";
    if (!isShootCategory || !duration || duration === "Custom") return basePrice;

    const getDurationMultiplier = (dur) => {
      if (dur === "2 Days") return 1.6;
      if (dur === "3 Days") return 2.2;
      return 1;
    };

    const baseMultiplier = getDurationMultiplier(service.duration);
    const targetMultiplier = getDurationMultiplier(duration);
    return Math.max(basePrice, Math.round(basePrice * (targetMultiplier / baseMultiplier)));
  };

  const handleServiceChange = (serviceName) => {
    const matched = catalogServices.find((s) => s.name === serviceName);
    if (matched) {
      setSelectedCatalogService(matched);
      setPostFormData((prev) => {
        const nextDuration = matched.duration || prev.eventDuration;
        const nextBudget =
          nextDuration === "Custom"
            ? prev.budget
            : calculatePackagePrice(matched, nextDuration) || prev.budget;
        return {
          ...prev,
          eventType: matched.name,
          budget: nextBudget,
          eventDuration: nextDuration
        };
      });
    } else {
      setPostFormData((prev) => ({ ...prev, eventType: serviceName }));
    }
  };

  const handleDurationChange = (nextDuration) => {
    setPostFormData((prev) => {
      const nextBudget =
        nextDuration !== "Custom" && selectedCatalogService
          ? calculatePackagePrice(selectedCatalogService, nextDuration)
          : prev.budget;
      return {
        ...prev,
        eventDuration: nextDuration,
        budget: nextBudget
      };
    });
  };

  const isUnderBudget = Boolean(
    selectedCatalogService?.minPrice &&
    Number(postFormData.budget) < Number(selectedCatalogService.minPrice)
  );

  // Lock body scroll and listen for Escape key when post order modal is open
  useEffect(() => {
    if (!showPostModal) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setShowPostModal(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [showPostModal]);

  // Custom Quotation & Bidding States
  const [selectedOrderToQuote, setSelectedOrderToQuote] = useState(null);
  const [quoteFormData, setQuoteFormData] = useState({
    quotedPrice: "",
    deliverables: "4K Sony Cinema coverage, color-graded photos, 3 viral reels",
    equipment: "Sony FX3 / A7IV + DJI Ronin Gimbal + Godox Lighting",
    estimatedDays: 2,
    message: "Experienced creative professional with 50+ successful projects. Guaranteed premium quality."
  });
  const [submittingQuote, setSubmittingQuote] = useState(false);
  const [expandedQuotesOrderId, setExpandedQuotesOrderId] = useState(null);
  const [acceptingQuoteId, setAcceptingQuoteId] = useState(null);

  // Payout withdrawal form state
  const [upiId, setUpiId] = useState("");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawing, setWithdrawing] = useState(false);

  // Admin Data states
  const [adminBookings, setAdminBookings] = useState([]);
  const [adminLeads, setAdminLeads] = useState([]);
  const [adminStaff, setAdminStaff] = useState([]);
  const [adminTasks, setAdminTasks] = useState([]);
  const [adminMarketplaceStats, setAdminMarketplaceStats] = useState({
    totalOrders: 0,
    confirmedOrders: 0,
    completedOrders: 0,
    openOrders: 0,
    financials: { grossMerchandiseValue: 0, totalPlatformCommission: 0, totalCreatorPayouts: 0 }
  });
  const [adminStats, setAdminStats] = useState({
    bookings: { total: 0, confirmed: 0, pending: 0 },
    leads: { total: 0, new: 0 },
    tasks: { total: 0, todo: 0, in_progress: 0, completed: 0 }
  });
  const [loadingAdminData, setLoadingAdminData] = useState(false);

  // Admin New Staff Form State
  const [newStaff, setNewStaff] = useState({ name: "", email: "", password: "" });
  const [regError, setRegError] = useState("");
  const [regSuccess, setRegSuccess] = useState("");
  const [registeringStaff, setRegisteringStaff] = useState(false);

  // Admin New Task Form State
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    priority: "medium",
    assignedTo: "",
    dueDate: ""
  });
  const [selectedTaskFiles, setSelectedTaskFiles] = useState([]);
  const [taskError, setTaskError] = useState("");
  const [taskSuccess, setTaskSuccess] = useState("");
  const [creatingTask, setCreatingTask] = useState(false);

  const formatDate = (dateStr) => {
    if (!dateStr) return "N/A";
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric"
    });
  };

  const loadAdminData = async () => {
    setLoadingAdminData(true);
    try {
      const [bookingsRes, leadsRes, staffRes, tasksRes, mktRes] = await Promise.allSettled([
        bookingService.getAllBookings({ limit: 100 }),
        leadService.getAllLeads({ limit: 100 }),
        authService.getAllUsers(),
        taskService.getAllTasks(),
        bookingService.getMarketplaceStats()
      ]);

      if (bookingsRes.status === "fulfilled" && bookingsRes.value?.data?.bookings) {
        setAdminBookings(bookingsRes.value.data.bookings);
      }
      if (leadsRes.status === "fulfilled" && leadsRes.value?.data?.leads) {
        setAdminLeads(leadsRes.value.data.leads);
      }
      if (staffRes.status === "fulfilled" && Array.isArray(staffRes.value?.data)) {
        setAdminStaff(staffRes.value.data);
      }
      if (tasksRes.status === "fulfilled" && Array.isArray(tasksRes.value?.data)) {
        setAdminTasks(tasksRes.value.data);
      }
      if (mktRes.status === "fulfilled" && mktRes.value?.data && mktRes.value.data.totalOrders !== undefined) {
        setAdminMarketplaceStats(mktRes.value.data);
      }

      const bList = bookingsRes.status === "fulfilled" ? (bookingsRes.value?.data?.bookings || []) : adminBookings;
      const lList = leadsRes.status === "fulfilled" ? (leadsRes.value?.data?.leads || []) : adminLeads;
      const tList = tasksRes.status === "fulfilled" ? (tasksRes.value?.data || []) : adminTasks;

      setAdminStats({
        bookings: {
          total: bList.length,
          confirmed: bList.filter(b => b.status === "confirmed").length,
          pending: bList.filter(b => b.status === "pending").length
        },
        leads: {
          total: lList.length,
          new: lList.filter(l => l.status === "new").length
        },
        tasks: {
          total: tList.length,
          todo: tList.filter(t => t.status === "todo").length,
          in_progress: tList.filter(t => t.status === "in_progress").length,
          completed: tList.filter(t => t.status === "completed").length
        }
      });
    } catch (e) {
      console.warn("Failed to load admin data:", e);
    } finally {
      setLoadingAdminData(false);
    }
  };

  const handleAssignBooking = async (bookingId, userId) => {
    try {
      await bookingService.updateBooking(bookingId, { assignedTo: userId || null });
      setAdminBookings(prev => prev.map(b => {
        if (b._id === bookingId) {
          const assignedUser = adminStaff.find(s => s._id === userId);
          return { ...b, assignedTo: assignedUser ? { _id: userId, name: assignedUser.name, email: assignedUser.email } : null };
        }
        return b;
      }));
      setSuccessMsg("Booking staff assignment updated.");
    } catch {
      setError("Failed to assign staff to booking.");
    }
  };

  const handleUpdateBookingStatus = async (bookingId, status) => {
    try {
      await bookingService.updateBookingStatus(bookingId, status);
      setAdminBookings(prev => prev.map(b => b._id === bookingId ? { ...b, status } : b));
      setSuccessMsg(`Booking status updated to ${status}.`);
    } catch {
      setError("Failed to update booking status.");
    }
  };

  const handleLaunchOrderToMarketplace = async (bookingId, launchData = {}) => {
    try {
      await bookingService.launchOrderToMarketplace(bookingId, launchData);
      setSuccessMsg("Order approved & launched to Creator Dashboard successfully!");
      setAdminBookings(prev => prev.map(b => b._id === bookingId ? { ...b, status: "open", isLaunched: true, adminApproved: true } : b));
      loadAdminData();
      loadDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to launch order to creator marketplace.");
    }
  };

  const handleFulfillInHouse = async (bookingId, fulfillData = {}) => {
    try {
      const res = await bookingService.fulfillInHouse(bookingId, fulfillData);
      const updatedBooking = res?.data;
      setSuccessMsg("Order assigned for In-House Fulfillment! 100% margin retained.");
      setAdminBookings(prev => prev.map(b => b._id === bookingId ? (updatedBooking || {
        ...b,
        status: "confirmed",
        fulfillmentType: "in_house",
        adminApproved: true,
        isLaunched: false,
        expenses: fulfillData.expenses || 0,
        netMargin: (b.totalPrice || b.budget || 0) - (fulfillData.expenses || 0)
      }) : b));
      loadAdminData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to assign in-house fulfillment.");
    }
  };

  const handleVerifyPayment = async (bookingId, paymentId, action = "verify", notes = "") => {
    try {
      await bookingService.verifyOrderPayment(bookingId, paymentId, action, notes);
      setSuccessMsg(action === "verify" ? "Payment verified and credited!" : "Payment rejected.");
      loadAdminData();
      loadDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update payment status.");
    }
  };

  const handleSettleCreatorPayout = async (bookingId, payoutRef = "", notes = "") => {
    try {
      await bookingService.settleCreatorPayout(bookingId, payoutRef, notes);
      setSuccessMsg("Creator payout settled and marked Paid!");
      loadAdminData();
      loadDashboardData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to settle creator payout.");
    }
  };

  const openClientPaymentModal = (order, payType = "advance") => {
    const total = order.sellingPrice || order.totalPrice || order.budget || 0;
    const paid = order.advancePaid || 0;
    const remaining = Math.max(0, total - paid);
    const advPct = order.advancePercent ?? 30;
    const suggestedAdvance = Math.min(remaining, Math.max(500, Math.round((total * advPct) / 100)));
    const amount = payType === "balance" || paid > 0 ? remaining : suggestedAdvance;

    setPaymentModalOrder(order);
    setPaymentForm({
      type: paid > 0 || amount >= remaining ? (paid > 0 ? "balance" : "full") : "advance",
      amount,
      method: "upi_manual",
      referenceId: ""
    });
  };

  const handleRazorpayCheckout = async () => {
    if (!paymentModalOrder) return;
    setSubmittingPayment(true);
    setError("");
    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        setError("Could not load Razorpay Checkout. Please check your internet connection or pay via Manual UPI below.");
        setSubmittingPayment(false);
        return;
      }

      const orderRes = await bookingService.createRazorpayOrder(paymentModalOrder._id, {
        type: paymentForm.type,
        amount: Number(paymentForm.amount)
      });

      const orderData = orderRes?.data;
      if (!orderData?.orderId || !orderData?.amount) {
        setError("Could not start online checkout. Please try again.");
        setSubmittingPayment(false);
        return;
      }

      const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID || orderData.keyId;

      const options = {
        key: keyId,
        amount: orderData.amount,
        currency: orderData.currency || "INR",
        name: "CoreGig",
        description: orderData.description || "CoreGig Service Booking",
        order_id: orderData.orderId,
        prefill: {
          name: orderData.prefill?.name || user?.name || "",
          email: orderData.prefill?.email || user?.email || "",
          contact: orderData.prefill?.contact || user?.phone || ""
        },
        theme: { color: "#76B900" },
        handler: async (response) => {
          try {
            const verifyRes = await bookingService.verifyRazorpayPayment(paymentModalOrder._id, {
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature
            });
            setSuccessMsg(verifyRes?.message || "Payment verified successfully!");
            setPaymentModalOrder(null);
            loadDashboardData();
            if (user?.role === "admin") loadAdminData();
          } catch (verifyErr) {
            setError(
              verifyErr.response?.data?.message ||
                "Payment was received but verification is pending. Please refresh in a moment or contact +91 88303 31309."
            );
          } finally {
            setSubmittingPayment(false);
          }
        },
        modal: {
          ondismiss: () => {
            setSubmittingPayment(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.on("payment.failed", (resp) => {
        setError(resp?.error?.description || "Payment failed or was cancelled. Please try again or use Manual UPI.");
        setSubmittingPayment(false);
      });
      rzp.open();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to initialize Razorpay checkout. Please try Manual UPI below.");
      setSubmittingPayment(false);
    }
  };

  const handleClientPaymentSubmit = async (e, overrideMethod = null) => {
    if (e) e.preventDefault();
    if (!paymentModalOrder) return;
    setSubmittingPayment(true);
    setError("");
    const methodToUse = overrideMethod || paymentForm.method;
    try {
      const res = await bookingService.submitOrderPayment(paymentModalOrder._id, {
        type: paymentForm.type,
        amount: Number(paymentForm.amount),
        method: methodToUse,
        referenceId: methodToUse === "demo_gateway" ? `DEMO-${Date.now().toString().slice(-8)}` : paymentForm.referenceId
      });
      setSuccessMsg(res.message || "Payment submitted successfully!");
      setPaymentModalOrder(null);
      loadDashboardData();
      if (user?.role === "admin") loadAdminData();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to submit payment.");
    } finally {
      setSubmittingPayment(false);
    }
  };

  const handleSavePayoutDetails = async (e) => {
    e.preventDefault();
    setSavingPayoutProfile(true);
    setError("");
    try {
      const res = await authService.updatePayoutDetails(payoutProfile);
      if (res?.data?.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      setSuccessMsg("Creator payout account details saved successfully!");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save payout details.");
    } finally {
      setSavingPayoutProfile(false);
    }
  };

  const handleAssignLead = async (leadId, userId) => {
    try {
      await leadService.updateLead(leadId, { assignedTo: userId || null });
      setAdminLeads(prev => prev.map(l => {
        if (l._id === leadId) {
          const assignedUser = adminStaff.find(s => s._id === userId);
          return { ...l, assignedTo: assignedUser ? { _id: userId, name: assignedUser.name, email: assignedUser.email } : null };
        }
        return l;
      }));
      setSuccessMsg("Enquiry assigned successfully.");
    } catch {
      setError("Failed to assign lead.");
    }
  };

  const handleUpdateLeadStatus = async (leadId, status) => {
    try {
      await leadService.updateLeadStatus(leadId, status);
      setAdminLeads(prev => prev.map(l => l._id === leadId ? { ...l, status } : l));
      setSuccessMsg(`Enquiry marked as ${status}.`);
    } catch {
      setError("Failed to update enquiry status.");
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    setTaskError("");
    setTaskSuccess("");
    setCreatingTask(true);
    if (!newTask.title.trim()) {
      setTaskError("Task title is required.");
      setCreatingTask(false);
      return;
    }
    try {
      const formData = new FormData();
      formData.append("title", newTask.title);
      formData.append("description", newTask.description);
      formData.append("priority", newTask.priority);
      if (newTask.assignedTo) formData.append("assignedTo", newTask.assignedTo);
      if (newTask.dueDate) formData.append("dueDate", newTask.dueDate);
      selectedTaskFiles.forEach((f) => formData.append("attachments", f));

      await taskService.createTask(formData);
      setTaskSuccess("New task created successfully!");
      setNewTask({ title: "", description: "", priority: "medium", assignedTo: "", dueDate: "" });
      setSelectedTaskFiles([]);
      loadAdminData();
    } catch {
      setTaskError("Failed to create task.");
    } finally {
      setCreatingTask(false);
    }
  };

  const handleUpdateTaskStatus = async (taskId, status) => {
    try {
      await taskService.updateTask(taskId, { status });
      setAdminTasks(prev => prev.map(t => t._id === taskId ? { ...t, status } : t));
      setSuccessMsg("Task status updated.");
    } catch {
      setError("Failed to update task status.");
    }
  };

  const handleAssignTask = async (taskId, userId) => {
    try {
      await taskService.updateTask(taskId, { assignedTo: userId || null });
      setAdminTasks(prev => prev.map(t => {
        if (t._id === taskId) {
          const assignedUser = adminStaff.find(s => s._id === userId);
          return { ...t, assignedTo: assignedUser ? { _id: userId, name: assignedUser.name, email: assignedUser.email } : null };
        }
        return t;
      }));
      setSuccessMsg("Task assignment updated.");
    } catch {
      setError("Failed to assign task.");
    }
  };

  const handleDeleteTask = (taskId) => {
    setConfirmDialog({
      title: "Delete Development Task",
      message: "Are you sure you want to delete this development task? This action cannot be undone.",
      confirmLabel: "Delete Task",
      variant: "danger",
      onConfirm: async () => {
        try {
          await taskService.deleteTask(taskId);
          setAdminTasks(prev => prev.filter(t => t._id !== taskId));
          setSuccessMsg("Task removed.");
        } catch {
          setError("Failed to delete task.");
        }
      }
    });
  };

  const handleRegisterStaff = async (e) => {
    e.preventDefault();
    setRegError("");
    setRegSuccess("");
    setRegisteringStaff(true);
    try {
      await authService.register(newStaff);
      setRegSuccess("Staff member added successfully!");
      setNewStaff({ name: "", email: "", password: "" });
      const staffRes = await authService.getAllUsers();
      setAdminStaff(staffRes?.data || []);
    } catch (err) {
      setRegError(err.response?.data?.message || "Failed to register staff.");
    } finally {
      setRegisteringStaff(false);
    }
  };

  const handleDeleteStaff = (staffId) => {
    setConfirmDialog({
      title: "Remove Staff Member",
      message: "Are you sure you want to remove this staff member? All their assignments will show as unassigned.",
      confirmLabel: "Remove Staff",
      variant: "danger",
      onConfirm: async () => {
        try {
          await authService.deleteUser(staffId);
          setAdminStaff(prev => prev.filter(s => s._id !== staffId));
          setSuccessMsg("Staff member removed.");
        } catch {
          setError("Failed to remove staff member.");
        }
      }
    });
  };

  // Sync saved payout profile when user loads
  useEffect(() => {
    if (user?.payoutDetails) {
      setPayoutProfile({
        upiId: user.payoutDetails.upiId || "",
        accountHolderName: user.payoutDetails.accountHolderName || "",
        accountNumber: user.payoutDetails.accountNumber || "",
        ifscCode: user.payoutDetails.ifscCode || ""
      });
    }
  }, [user]);

  // Authentication check & Initial Mode setup
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userStr = localStorage.getItem("user");

    if (!token || !userStr) {
      navigate("/login");
      return;
    }

    let parsedUser;
    try {
      parsedUser = JSON.parse(userStr);
    } catch {
      navigate("/login");
      return;
    }

    setUser(parsedUser);

    // Set initial mode with role enforcement
    const params = new URLSearchParams(window.location.search);
    const urlMode = params.get("mode");
    const isUserAdmin = parsedUser.role === "admin";

    if (isUserAdmin && (urlMode === "admin" || !urlMode)) {
      setDashboardMode("admin");
      setActiveMenu("admin-overview");
      loadAdminData();
    } else if (urlMode === "client" || urlMode === "customer") {
      setDashboardMode("client");
      setActiveMenu("client-dashboard");
    } else if (urlMode === "creator") {
      setDashboardMode("creator");
      setActiveMenu("dashboard");
    } else if (parsedUser.role === "client") {
      setDashboardMode("client");
      setActiveMenu("client-dashboard");
    } else {
      setDashboardMode("creator");
      setActiveMenu("dashboard");
    }

    if (isUserAdmin) {
      loadAdminData();
    }

    // Refresh latest user profile (e.g. payoutDetails / earnings) in background
    authService.getCurrentUser()
      .then((meRes) => {
        if (meRes?.data) {
          setUser(meRes.data);
          localStorage.setItem("user", JSON.stringify(meRes.data));
        }
      })
      .catch(() => {});
  }, [navigate]);

  // React to URL query search params (?mode=admin / client / creator)
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const urlMode = params.get("mode");
    if (!user) return;
    if (urlMode === "admin" && user.role === "admin") {
      setDashboardMode("admin");
      setActiveMenu("admin-overview");
      loadAdminData();
    } else if (urlMode === "client" || urlMode === "customer") {
      setDashboardMode("client");
      setActiveMenu("client-dashboard");
    } else if (urlMode === "creator") {
      setDashboardMode("creator");
      setActiveMenu("dashboard");
    }
  }, [location.search, user]);

  // Mode Switcher Handler (Unified across Admin, Client, and Creator)
  const handleSwitchMode = (mode) => {
    if (user?.role && user.role !== "admin") {
      return;
    }
    setDashboardMode(mode);
    setMobileSidebarOpen(false);
    if (mode === "admin") {
      setActiveMenu("admin-overview");
      loadAdminData();
    } else if (mode === "client") {
      setActiveMenu("client-dashboard");
    } else {
      setActiveMenu("dashboard");
    }
  };

  // Load Dashboard Data
  const loadDashboardData = async () => {
    setRefreshing(true);
    setError("");
    try {
      const [marketRes, claimedRes, clientRes] = await Promise.allSettled([
        bookingService.getAvailableOrders({
          eventType: filterCategory !== "all" ? filterCategory : undefined,
          search: searchQuery || undefined
        }),
        bookingService.getMyFreelancerOrders(),
        bookingService.getMyClientOrders()
      ]);

      if (marketRes.status === "fulfilled") {
        setAvailableOrders(marketRes.value?.data || []);
      }
      if (claimedRes.status === "fulfilled") {
        setMyClaimedOrders(claimedRes.value?.data?.orders || []);
        if (claimedRes.value?.data?.stats) {
          setFreelancerStats(claimedRes.value.data.stats);
        }
      }
      if (clientRes.status === "fulfilled") {
        setMyClientOrders(clientRes.value?.data || []);
      }

      if (user?.role === "admin") {
        loadAdminData();
      }
    } catch (err) {
      console.warn("Dashboard data refresh note:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    if (user) {
      loadDashboardData();
    }
  }, [user, filterCategory]);

  // Handle Claim
  // Handle Provider Custom Quotation Submission
  const handleSubmitQuotation = async (e) => {
    e.preventDefault();
    if (!selectedOrderToQuote) return;
    setSubmittingQuote(true);
    setError("");

    try {
      await bookingService.submitQuotation(selectedOrderToQuote._id, quoteFormData);
      setSuccessMsg(`Your quotation of ₹${Number(quoteFormData.quotedPrice).toLocaleString()} for "${selectedOrderToQuote.title}" was submitted! The client will review your bid.`);
      setSelectedOrderToQuote(null);
      setQuoteFormData({
        quotedPrice: "",
        deliverables: "4K Sony Cinema coverage, color-graded photos, 3 viral reels",
        equipment: "Sony FX3 / A7IV + DJI Ronin Gimbal + Godox Lighting",
        estimatedDays: 2,
        message: "Experienced creative professional with 50+ successful projects. Guaranteed premium quality."
      });
      loadDashboardData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to submit quotation.");
    } finally {
      setSubmittingQuote(false);
    }
  };

  // Handle Client Accepting a Provider Quotation
  const handleAcceptQuotation = (orderId, quoteId, providerName, price) => {
    setConfirmDialog({
      title: "Accept Creator Quotation",
      message: `Accept quotation from ${providerName} for ₹${Number(price).toLocaleString()}? This confirms the booking and unlocks direct phone & WhatsApp contacts.`,
      confirmLabel: "Accept & Confirm Booking",
      variant: "primary",
      onConfirm: async () => {
        setAcceptingQuoteId(quoteId);
        setError("");
        try {
          await bookingService.acceptQuotation(orderId, quoteId);
          setSuccessMsg(`Quotation accepted! Booking confirmed with ${providerName}. Contact details unlocked!`);
          loadDashboardData();
        } catch (err) {
          console.error(err);
          setError(err.response?.data?.message || "Failed to accept quotation.");
        } finally {
          setAcceptingQuoteId(null);
        }
      }
    });
  };

  const handleConfirmClaim = async () => {
    if (!selectedOrderToClaim) return;
    setClaiming(true);
    setError("");

    try {
      const res = await bookingService.claimOrder(selectedOrderToClaim._id);
      setClaimedOrderDetails(res?.data);
      setSuccessMsg(`Congratulations! You claimed "${selectedOrderToClaim.title}". Client details unlocked!`);
      setSelectedOrderToClaim(null);
      loadDashboardData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to claim order. It might already be claimed or expired.");
    } finally {
      setClaiming(false);
    }
  };

  // Handle Complete Order (Credits earnings)
  const handleCompleteOrder = async (orderId) => {
    try {
      const res = await bookingService.completeOrder(orderId);
      setSuccessMsg(res?.message || "Order marked completed! Payout has been credited.");
      loadDashboardData();
      if (user?.role === "admin") loadAdminData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to complete order.");
    }
  };

  // Handle Cancel Client Order
  const handleCancelOrder = (orderId) => {
    setConfirmDialog({
      title: "Cancel Shoot Order",
      message: "Are you sure you want to cancel this shoot order? It will be removed from the live marketplace.",
      confirmLabel: "Yes, Cancel Order",
      variant: "danger",
      onConfirm: async () => {
        try {
          await bookingService.cancelOrder(orderId);
          setSuccessMsg("Order cancelled successfully.");
          loadDashboardData();
        } catch (err) {
          console.error(err);
          setError(err.response?.data?.message || "Failed to cancel order.");
        }
      }
    });
  };

  // Handle Post Order Submit
  const handlePostOrderSubmit = async (e) => {
    e.preventDefault();
    setPostingOrder(true);
    setError("");

    if (!postFormData.title || !postFormData.eventDate || !postFormData.eventLocation || !postFormData.budget) {
      setError("Please fill in all required fields.");
      setPostingOrder(false);
      return;
    }

    if (selectedCatalogService?.minPrice && Number(postFormData.budget) < Number(selectedCatalogService.minPrice)) {
      setError(`Minimum allowable budget for "${selectedCatalogService.name}" is ₹${selectedCatalogService.minPrice.toLocaleString()} to cover verified creator rates.`);
      setPostingOrder(false);
      return;
    }

    try {
      const isCustom = postFormData.eventDuration === "Custom" || !selectedCatalogService;
      const finalBudget = isCustom
        ? Number(postFormData.budget)
        : calculatePackagePrice(selectedCatalogService, postFormData.eventDuration);

      await bookingService.postMarketplaceOrder({
        ...postFormData,
        budget: finalBudget,
        category: selectedCatalogService?.category || "photography",
        service: selectedCatalogService?._id || undefined,
        customerName: user?.name,
        customerEmail: user?.email,
        customerPhone: user?.phone || "+91 99999 99999"
      });

      setSuccessMsg("Booking request submitted successfully! CoreGig studio admin will review details and coordinate professional execution shortly.");
      const resetService = catalogServices.find((s) => s.name.toLowerCase().includes("pre-wedding")) || catalogServices[0] || null;
      setSelectedCatalogService(resetService);
      setPostFormData({
        title: "",
        eventType: resetService?.name || "Pre-Wedding Shoot",
        eventDate: "",
        eventLocation: "",
        eventDuration: resetService?.duration || "Full Day",
        guestCount: 2,
        budget: resetService?.price || 25000,
        expiryHours: 24,
        message: ""
      });
      setShowPostModal(false);
      if (user?.role === "admin" || dashboardMode === "client") {
        if (dashboardMode !== "client" && user?.role === "admin") {
          setDashboardMode("client");
        }
        setActiveMenu("my-orders");
      }
      loadDashboardData();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Failed to publish order.");
    } finally {
      setPostingOrder(false);
    }
  };

  // Pre-fill Package for Instant 1-Click Booking
  const handlePreFillPackage = (title, category, budget, loc = "Lonavala / Alibaug") => {
    const matched = catalogServices.find(
      (s) =>
        s.name.toLowerCase().includes(category.toLowerCase()) ||
        (s.category || "").toLowerCase() === category.toLowerCase()
    ) || null;
    setSelectedCatalogService(null);
    setPostFormData((prev) => ({
      ...prev,
      title,
      eventType: matched ? matched.name : category,
      eventDuration: "Custom",
      budget,
      eventLocation: loc
    }));
    setShowPostModal(true);
  };

  // Handle Instant UPI Payout Request
  const handleWithdrawPayout = (e) => {
    e.preventDefault();
    if (!upiId || !withdrawAmount) {
      setError("Please enter a valid UPI ID and withdrawal amount.");
      return;
    }
    const amt = Number(withdrawAmount);
    if (isNaN(amt) || amt <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    if (amt > totalUserEarnings) {
      setError(`Withdrawal amount exceeds your available balance of ₹${totalUserEarnings.toLocaleString()}.`);
      return;
    }

    setWithdrawing(true);
    setTimeout(() => {
      setWithdrawing(false);
      setSuccessMsg(`Instant payout request of ₹${amt.toLocaleString()} processed! Transferred to ${upiId} via IMPS.`);
      setWithdrawAmount("");
      setUpiId("");
    }, 1200);
  };

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
  };

  // =========================================================================
  // DYNAMIC DATA CALCULATIONS (100% Dynamic from live orders)
  // =========================================================================
  const allKnownOrders = useMemo(() => {
    const list = [...availableOrders, ...myClaimedOrders];
    myClientOrders.forEach(co => {
      if (!list.some(item => item._id === co._id)) {
        list.push(co);
      }
    });
    return list;
  }, [availableOrders, myClaimedOrders, myClientOrders]);

  // Completed & Active Claimed Gigs
  const completedClaimed = useMemo(() => myClaimedOrders.filter(o => o.status === "completed"), [myClaimedOrders]);
  const activeClaimed = useMemo(() => myClaimedOrders.filter(o => o.status === "claimed" || o.status === "confirmed" || o.status === "in_progress"), [myClaimedOrders]);

  // Client Orders stats
  const clientPendingOrders = useMemo(() => myClientOrders.filter(o => o.status === "pending" || !o.isLaunched), [myClientOrders]);
  const clientOpenOrders = useMemo(() => myClientOrders.filter(o => o.status === "open" && o.isLaunched), [myClientOrders]);
  const clientClaimedOrders = useMemo(() => myClientOrders.filter(o => o.status === "claimed" || o.status === "confirmed" || o.status === "in_progress"), [myClientOrders]);
  const clientCompletedOrders = useMemo(() => myClientOrders.filter(o => o.status === "completed"), [myClientOrders]);
  const clientTotalBudgetSecured = useMemo(() => myClientOrders.reduce((sum, o) => sum + (o.totalPrice || o.budget || 0), 0), [myClientOrders]);

  // Real Calculated Earnings
  const totalUserEarnings = useMemo(() => {
    const earnedFromClaimed = completedClaimed.reduce((sum, o) => sum + (o.freelancerPayout || (o.budget ? Math.round(o.budget * 0.9) : 0)), 0);
    return Math.max(user?.totalEarnings || 0, earnedFromClaimed);
  }, [user, completedClaimed]);

  const pendingEscrowPayout = useMemo(() => {
    return activeClaimed.reduce((sum, o) => sum + (o.freelancerPayout || (o.budget ? Math.round(o.budget * 0.9) : 0)), 0);
  }, [activeClaimed]);

  const totalCommissionPaid = useMemo(() => {
    return completedClaimed.reduce((sum, o) => sum + (o.platformFee || (o.budget ? Math.round(o.budget * 0.1) : 0)), 0);
  }, [completedClaimed]);

  // Dynamic Category Distribution from all real orders
  const { dynamicCategories, topCategory } = useMemo(() => {
    const counts = {};
    allKnownOrders.forEach(o => {
      const raw = `${o.eventType || ""} ${o.category || ""}`.toLowerCase();
      let bucket = "event";
      if (raw.includes("pre-wedding") || raw.includes("pre wedding")) bucket = "pre-wedding";
      else if (raw.includes("wedding") || raw.includes("engagement") || raw.includes("roka") || raw.includes("haldi")) bucket = "wedding";
      else if (raw.includes("drone") || raw.includes("reel") || raw.includes("video") || raw.includes("cinema") || raw.includes("film")) bucket = "cinematography";
      else if (raw.includes("fashion") || raw.includes("brand") || raw.includes("product") || raw.includes("corporate") || raw.includes("commercial") || raw.includes("digital")) bucket = "commercial";
      else if (raw.includes("portrait") || raw.includes("maternity") || raw.includes("baby")) bucket = "portrait";
      counts[bucket] = (counts[bucket] || 0) + 1;
    });

    const total = allKnownOrders.length;
    const categoryConfig = [
      { key: "pre-wedding", label: "Pre-Wedding", color: "#76B900" },
      { key: "wedding", label: "Wedding", color: "#A3E635" },
      { key: "commercial", label: "Commercial", color: "#38BDF8" },
      { key: "cinematography", label: "Cinematography", color: "#F59E0B" },
      { key: "portrait", label: "Portrait", color: "#EC4899" },
      { key: "event", label: "Event", color: "#8B5CF6" }
    ];

    const results = categoryConfig.map(c => {
      const count = counts[c.key] || 0;
      const pct = total > 0 ? Math.round((count / total) * 100) : 0;
      return {
        ...c,
        count,
        percentage: pct
      };
    });

    const sorted = [...results].sort((a, b) => b.percentage - a.percentage);
    const top = total > 0 && sorted[0].count > 0 ? sorted[0] : { label: "No Orders Yet", percentage: 0, count: 0 };

    return { dynamicCategories: results, topCategory: top };
  }, [allKnownOrders]);

  // Dynamic Doughnut SVG Slices (Circumference ~ 239)
  const doughnutSlices = useMemo(() => {
    let offset = 0;
    const activeSlices = dynamicCategories.filter(c => c.percentage > 0).slice(0, 4);
    if (activeSlices.length === 0) {
      return [];
    }

    return activeSlices.map(cat => {
      const length = Math.max(4, Math.round((cat.percentage / 100) * 239));
      const slice = {
        ...cat,
        dashArray: `${length} ${239 - length}`,
        dashOffset: -offset
      };
      offset += length;
      return slice;
    });
  }, [dynamicCategories]);

  // Dynamic 12-month / 12-bar revenue breakdown
  const barChartData = useMemo(() => {
    const months = ["01", "02", "03", "04", "05", "06", "07", "08", "09", "10", "11", "12"];
    const monthTotals = months.map(m => ({ label: m, volume: 0, count: 0 }));

    allKnownOrders.forEach(ord => {
      const d = ord.eventDate || ord.createdAt ? new Date(ord.eventDate || ord.createdAt) : new Date();
      const mIdx = d.getMonth();
      const val = ord.totalPrice || ord.budget || 0;
      if (monthTotals[mIdx]) {
        monthTotals[mIdx].volume += val;
        monthTotals[mIdx].count += 1;
      }
    });

    const maxVol = Math.max(...monthTotals.map(m => m.volume), 1);
    const hasAnyOrders = allKnownOrders.length > 0;
    return monthTotals.map((m) => {
      const hasReal = m.volume > 0;
      const h1Val = hasReal ? Math.max(20, Math.min(95, Math.round((m.volume / maxVol) * 90))) : (hasAnyOrders ? 4 : 2);
      const h2Val = hasReal ? Math.round(h1Val * 0.55) : 0;
      return {
        ...m,
        h1: `${h1Val}%`,
        h2: `${h2Val}%`
      };
    });
  }, [allKnownOrders]);

  // Modal budget calculator
  const budgetNum = Number(postFormData.budget) || 0;
  const platformFeeCalc = Math.round(budgetNum * 0.10);
  const creatorPayoutCalc = budgetNum - platformFeeCalc;

  // Filtered lists for dedicated pages
  const filteredAvailableOrders = useMemo(() => {
    let list = [...availableOrders];
    if (filterCategory !== "all") {
      const target = filterCategory.toLowerCase();
      list = list.filter(o =>
        (o.eventType || "").toLowerCase().includes(target) ||
        (o.category || "").toLowerCase().includes(target)
      );
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(o =>
        (o.title || "").toLowerCase().includes(q) ||
        (o.eventLocation || "").toLowerCase().includes(q) ||
        (o.eventType || "").toLowerCase().includes(q)
      );
    }
    if (marketplaceSort === "highest") {
      list.sort((a, b) => (b.totalPrice || b.budget || 0) - (a.totalPrice || a.budget || 0));
    } else if (marketplaceSort === "lowest") {
      list.sort((a, b) => (a.totalPrice || a.budget || 0) - (b.totalPrice || b.budget || 0));
    } else {
      list.sort((a, b) => new Date(a.expiresAt).getTime() - new Date(b.expiresAt).getTime());
    }
    return list;
  }, [availableOrders, filterCategory, searchQuery, marketplaceSort]);

  const filteredMyClaimedOrders = useMemo(() => {
    let list = [...myClaimedOrders];
    if (myGigsStatusFilter === "active") {
      list = list.filter(o => o.status !== "completed" && o.status !== "cancelled");
    } else if (myGigsStatusFilter === "completed") {
      list = list.filter(o => o.status === "completed");
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(o =>
        (o.title || "").toLowerCase().includes(q) ||
        (o.eventLocation || "").toLowerCase().includes(q) ||
        (o.customerName || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [myClaimedOrders, myGigsStatusFilter, searchQuery]);

  const filteredClientOrders = useMemo(() => {
    let list = [...myClientOrders];
    if (clientOrdersFilter === "pending") {
      list = list.filter(o => o.status === "pending" || !o.isLaunched);
    } else if (clientOrdersFilter === "open") {
      list = list.filter(o => o.status === "open" && o.isLaunched);
    } else if (clientOrdersFilter === "claimed") {
      list = list.filter(o => o.status === "claimed" || o.status === "confirmed" || o.status === "in_progress");
    } else if (clientOrdersFilter === "completed") {
      list = list.filter(o => o.status === "completed");
    } else if (clientOrdersFilter === "cancelled") {
      list = list.filter(o => o.status === "cancelled");
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(o =>
        (o.title || "").toLowerCase().includes(q) ||
        (o.eventLocation || "").toLowerCase().includes(q)
      );
    }
    return list;
  }, [myClientOrders, clientOrdersFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F8F9FD] dark:bg-[#0C0A09] text-[#1E293B] dark:text-[#E2E8F0] flex font-sans antialiased">

      {/* Mobile Drawer Backdrop */}
      {mobileSidebarOpen && (
        <div
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 md:hidden backdrop-blur-sm"
        />
      )}

      {/* ========================================================================= */}
      {/* 1. LEFT SIDEBAR (ADAPTIVE TO CREATOR MODE vs CLIENT MODE) */}
      {/* ========================================================================= */}
      <aside
        data-lenis-prevent
        className={`w-64 bg-white dark:bg-[#12100E] border-r border-[#E2E8F0] dark:border-[#262626] shrink-0 flex flex-col justify-between z-40 transition-transform duration-300 md:translate-x-0 sticky top-0 h-screen overflow-hidden ${
          mobileSidebarOpen ? "fixed inset-y-0 left-0 translate-x-0 flex shadow-2xl" : "hidden md:flex"
        }`}
      >
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain scrollbar-hide">
          {/* Brand Logo header */}
          <div className="h-20 flex items-center justify-between px-6 border-b border-[#F1F5F9] dark:border-[#262626]">
            <Link to="/" className="flex items-center gap-3 !no-underline group">
              <img
                src="/logo-emblem.png"
                alt="COREGIG"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105 shrink-0 dark:hidden"
              />
              <img
                src="/logo-emblem-dark.png"
                alt="COREGIG"
                className="h-9 w-auto object-contain transition-transform group-hover:scale-105 shrink-0 hidden dark:block"
              />
              <div className="flex flex-col text-left leading-tight">
                <span className="font-extrabold text-base tracking-tight text-black dark:text-white">COREGIG</span>
                <span className="block text-[10px] uppercase tracking-wider text-[#76B900] font-bold">
                  {dashboardMode === "admin" ? "Admin Workspace" : dashboardMode === "creator" ? "Creator Hub" : "Client Portal"}
                </span>
              </div>
            </Link>
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(false)}
              className="md:hidden p-1 text-[#334155] dark:text-[#94A3B8] hover:text-black dark:hover:text-white"
            >
              <X size={18} />
            </button>
          </div>

          {/* Quick Mode Toggle inside Sidebar: Admin Only Switcher or Non-Admin Role Badge */}
          {user?.role === "admin" ? (
            <div className="px-4 pt-4 space-y-2">
              <div className="text-[10px] uppercase font-bold tracking-wider text-[#334155] dark:text-[#94A3B8]">
                Switch Workspace
              </div>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-[#F1F5F9] dark:bg-[#1A1614] p-1 border border-[#E2E8F0] dark:border-[#2D2825]">
                <button
                  type="button"
                  onClick={() => handleSwitchMode("admin")}
                  className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                    dashboardMode === "admin"
                      ? "bg-[#76B900] text-black shadow-sm"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:text-black dark:hover:text-white"
                  }`}
                  title="Switch to Admin Workspace"
                >
                  <ShieldCheck size={12} />
                  <span>Admin</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode("client")}
                  className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                    dashboardMode === "client"
                      ? "bg-[#76B900] text-black shadow-sm"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:text-black dark:hover:text-white"
                  }`}
                  title="Switch to Client & Customer Dashboard"
                >
                  <Briefcase size={12} />
                  <span>Client</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchMode("creator")}
                  className={`flex items-center justify-center gap-1 py-1.5 rounded-lg text-[11px] font-bold transition-all ${
                    dashboardMode === "creator"
                      ? "bg-[#76B900] text-black shadow-sm"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:text-black dark:hover:text-white"
                  }`}
                  title="Switch to Creator Hub Dashboard"
                >
                  <Camera size={12} />
                  <span>Creator</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="px-4 pt-4">
              <div className="flex items-center gap-2 rounded-xl bg-[#F1F5F9]/80 dark:bg-[#1A1614] px-3 py-2 border border-[#E2E8F0] dark:border-[#2D2825]">
                {dashboardMode === "client" ? (
                  <>
                    <Briefcase size={13} className="text-[#76B900]" />
                    <span className="text-xs font-bold text-black dark:text-white">Client Portal</span>
                  </>
                ) : (
                  <>
                    <Camera size={13} className="text-[#76B900]" />
                    <span className="text-xs font-bold text-black dark:text-white">Creator Hub</span>
                  </>
                )}
              </div>
            </div>
          )}

          {/* Navigation Section */}
          <div className="px-4 py-4 space-y-6">

            {/* ==================================================== */}
            {/* 0) ADMIN WORKSPACE SIDEBAR NAVIGATION */}
            {/* ==================================================== */}
            {dashboardMode === "admin" && (
              <div className="space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#334155] dark:text-[#94A3B8] px-3 py-1">
                  Admin Master Menu
                </div>
                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-overview"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-overview"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <LayoutDashboard size={15} />
                    <span>Overview</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-bookings"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-bookings"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Calendar size={15} />
                    <span>Bookings List</span>
                  </div>
                  {adminBookings.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#76B900] text-black">
                      {adminBookings.length}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-leads"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-leads"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Inbox size={15} />
                    <span>Customer Enquiries</span>
                  </div>
                  {adminStats.leads.new > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-500 text-black">
                      {adminStats.leads.new}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-tasks"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-tasks"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <FileCode size={15} />
                    <span>Website Tasks</span>
                  </div>
                  {adminTasks.length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-extrabold bg-[#333] text-white">
                      {adminTasks.length}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-staff"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-staff"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Users size={15} />
                    <span>Staff Directory</span>
                  </div>
                  <span className="text-[10px] text-[#334155] dark:text-[#94A3B8]">{adminStaff.length}</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-cms"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-cms"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Sliders size={15} />
                    <span>Website CMS & Media</span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-services"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-services"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Tag size={15} />
                    <span>Services & Pricing Master</span>
                  </div>
                  <span className="text-[10px] text-[#76B900] font-bold">Auto-Price</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-marketplace"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-marketplace"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <ShoppingBag size={15} />
                    <span>Marketplace Monitor</span>
                  </div>
                  <span className="text-[10px] text-[#76B900] font-bold">10% Fee</span>
                </button>

                <button
                  type="button"
                  onClick={() => { setActiveMenu("admin-payments"); setMobileSidebarOpen(false); }}
                  className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all ${
                    activeMenu === "admin-payments"
                      ? "bg-[#76B900]/15 text-[#76B900] border border-[#76B900]/30"
                      : "text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F1F5F9] dark:hover:bg-[#1A1614] hover:text-black dark:hover:text-white"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <DollarSign size={15} />
                    <span>Payments & Settlements</span>
                  </div>
                  {adminBookings.some(b => (b.payments || []).some(p => p.status === "pending_verification" && p.method !== "razorpay")) && (
                    <span className="px-1.5 py-0.5 rounded-full bg-amber-500 text-black text-[10px] font-black">
                      Verify
                    </span>
                  )}
                </button>
              </div>
            )}

            {/* ==================================================== */}
            {/* A) CREATOR MODE SIDEBAR NAVIGATION (EARN MONEY) */}
            {/* ==================================================== */}
            {dashboardMode === "creator" && (
              <div>
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#334155] dark:text-[#94A3B8] mb-2">
                  CREATOR MENU
                </p>
                <nav className="space-y-1">
                  {/* Dashboard Overview */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("dashboard");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "dashboard"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <LayoutDashboard size={16} className={activeMenu === "dashboard" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                    <span>Dashboard</span>
                  </button>

                  {/* Live Gig Orders */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("marketplace");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "marketplace"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <ShoppingBag size={16} className={activeMenu === "marketplace" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                      <span>Live Gig Orders</span>
                    </div>
                    {availableOrders.length > 0 && (
                      <span className="h-5 min-w-[20px] px-1 rounded-full bg-[#76B900] text-black text-[10px] font-extrabold flex items-center justify-center">
                        {availableOrders.length}
                      </span>
                    )}
                  </button>

                  {/* My Claimed Gigs */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("my-gigs");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "my-gigs"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Camera size={16} className={activeMenu === "my-gigs" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                      <span>My Claimed Gigs</span>
                    </div>
                    {myClaimedOrders.length > 0 && (
                      <span className="h-5 min-w-[20px] px-1 rounded-full bg-[#E2E8F0] dark:bg-[#333] text-[#1E293B] dark:text-white text-[10px] font-bold flex items-center justify-center">
                        {myClaimedOrders.length}
                      </span>
                    )}
                  </button>

                  {/* Post New Order Button */}
                  <button
                    type="button"
                    onClick={() => setShowPostModal(true)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-black bg-[#76B900] hover:bg-[#68A500] transition-all shadow-sm"
                  >
                    <PlusCircle size={16} className="text-black" />
                    <span>+ Post New Order</span>
                  </button>
                </nav>
              </div>
            )}

            {/* ==================================================== */}
            {/* B) CLIENT MODE SIDEBAR NAVIGATION (BOOK SHOOTS) */}
            {/* ==================================================== */}
            {dashboardMode === "client" && (
              <div>
                <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#334155] dark:text-[#94A3B8] mb-2">
                  CLIENT MENU
                </p>
                <nav className="space-y-1">
                  {/* Client Overview */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("client-dashboard");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "client-dashboard"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <LayoutDashboard size={16} className={activeMenu === "client-dashboard" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                    <span>Client Dashboard</span>
                  </button>

                  {/* My Posted Shoot Orders */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("my-orders");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "my-orders"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Briefcase size={16} className={activeMenu === "my-orders" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                      <span>My Posted Orders</span>
                    </div>
                    {myClientOrders.length > 0 && (
                      <span className="h-5 min-w-[20px] px-1 rounded-full bg-[#76B900] text-black text-[10px] font-extrabold flex items-center justify-center">
                        {myClientOrders.length}
                      </span>
                    )}
                  </button>

                  {/* + Book / Post Shoot Order Button */}
                  <button
                    type="button"
                    onClick={() => setShowPostModal(true)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-black bg-[#76B900] hover:bg-[#68A500] transition-all shadow-sm"
                  >
                    <PlusCircle size={16} className="text-black" />
                    <span>+ Book / Post Shoot</span>
                  </button>

                  {/* Browse Live Gigs */}
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("marketplace");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "marketplace"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <ShoppingBag size={16} className={activeMenu === "marketplace" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                    <span>Browse Live Gigs</span>
                  </button>
                </nav>
              </div>
            )}

            {/* Nav Section: FINANCIALS & OTHERS */}
            <div>
              <p className="px-3 text-[11px] font-bold uppercase tracking-wider text-[#334155] dark:text-[#94A3B8] mb-2">
                FINANCIALS & ACCOUNT
              </p>
              <nav className="space-y-1">
                {dashboardMode === "creator" ? (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("earnings");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "earnings"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <CreditCard size={16} className={activeMenu === "earnings" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                    <span>Payouts & Commission</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMenu("invoices");
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                      activeMenu === "invoices"
                        ? "bg-[#76B900]/15 text-black dark:text-white font-bold border-l-4 border-[#76B900]"
                        : "text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white"
                    }`}
                  >
                    <Receipt size={16} className={activeMenu === "invoices" ? "text-[#76B900]" : "text-[#334155] dark:text-[#94A3B8]"} />
                    <span>Invoices & Escrow</span>
                  </button>
                )}

                <Link
                  to="/"
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC] dark:hover:bg-[#1C1816] hover:text-[#1E293B] dark:hover:text-white !no-underline"
                >
                  <ArrowUpRight size={16} className="text-[#76B900]" />
                  <span>Visit Main Website</span>
                </Link>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-all"
                >
                  <LogOut size={16} className="text-rose-500" />
                  <span>Sign Out</span>
                </button>
              </nav>
            </div>
          </div>
        </div>

        {/* User Card at bottom of sidebar */}
        <div className="shrink-0 p-4 border-t border-[#F1F5F9] dark:border-[#262626] m-2 rounded-2xl bg-[#F8FAFC] dark:bg-[#1A1614]">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-[#76B900] text-black flex items-center justify-center font-black text-xs shrink-0">
              {user?.name ? user.name[0].toUpperCase() : "U"}
            </div>
            <div className="truncate flex-1">
              <div className="text-xs font-bold text-[#1E293B] dark:text-white truncate">{user?.name || "User"}</div>
              <div className="text-[10px] text-[#76B900] font-bold capitalize truncate">
                {user?.role === "admin"
                  ? `Admin • ${dashboardMode === "admin" ? "Master Control" : dashboardMode === "creator" ? "Creator View" : "Client View"}`
                  : (dashboardMode === "creator" ? "Photographer / Creator" : "Client / Booking")}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* ========================================================================= */}
      {/* 2. MAIN CONTENT AREA */}
      {/* ========================================================================= */}
      <div className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#F8F9FD] dark:bg-[#0C0A09]">

        {/* Top Header Bar */}
        <header className="h-20 bg-white dark:bg-[#12100E] border-b border-[#E2E8F0] dark:border-[#262626] px-4 md:px-8 flex items-center justify-between gap-4 lg:gap-6 sticky top-0 z-20 shrink-0">
          <div className="flex items-center gap-3 w-full max-w-[260px] lg:max-w-xs shrink-1">
            {/* Mobile Hamburger toggle */}
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
              className="md:hidden p-2 rounded-xl border border-[#E2E8F0] dark:border-[#333] text-[#1F2937] dark:text-[#CBD5E1] hover:text-black dark:hover:text-white bg-white dark:bg-[#1A1614]"
              aria-label="Toggle menu"
            >
              <Menu size={18} />
            </button>

            {/* Live Search bar */}
            <div className="relative w-full">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#334155] dark:text-[#94A3B8]" />
              <input
                type="text"
                placeholder={dashboardMode === "creator" ? "Search photoshoot, client, city..." : "Search my bookings, photographers..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && loadDashboardData()}
                className="w-full h-10 pl-10 pr-4 rounded-xl bg-[#F8F9FD] dark:bg-[#1C1816] border border-[#E2E8F0] dark:border-[#333] text-xs text-[#1E293B] dark:text-white placeholder-[#94A3B8] outline-none focus:border-[#76B900] focus:bg-white dark:focus:bg-[#141210] transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#334155] dark:text-[#94A3B8] hover:text-black dark:hover:text-white"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Center Cluster: Desktop Mode Switcher (Admin Only) or Role Indicator */}
          {user?.role === "admin" ? (
            <div className="hidden md:flex items-center gap-1 shrink-0 rounded-xl bg-[#F1F5F9] dark:bg-[#1A1614] p-1 border border-[#E2E8F0] dark:border-[#2D2825] shadow-sm">
              <button
                type="button"
                onClick={() => handleSwitchMode("admin")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardMode === "admin"
                    ? "bg-[#76B900] text-black shadow-sm"
                    : "text-[#1F2937] dark:text-[#94A3B8] hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
                title="Switch to Admin Workspace"
              >
                <ShieldCheck size={13} className={dashboardMode === "admin" ? "text-black" : "text-[#76B900]"} />
                <span>Admin Workspace</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode("client")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardMode === "client"
                    ? "bg-[#76B900] text-black shadow-sm"
                    : "text-[#1F2937] dark:text-[#94A3B8] hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
                title="Switch to Client & Customer Dashboard"
              >
                <Briefcase size={13} />
                <span>Client & Customer</span>
              </button>
              <button
                type="button"
                onClick={() => handleSwitchMode("creator")}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  dashboardMode === "creator"
                    ? "bg-[#76B900] text-black shadow-sm"
                    : "text-[#1F2937] dark:text-[#94A3B8] hover:text-black dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5"
                }`}
                title="Switch to Creator Hub Dashboard"
              >
                <Camera size={13} />
                <span>Creator Hub</span>
              </button>
            </div>
          ) : (
            <div className="hidden xl:flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#F1F5F9] dark:bg-[#1A1614] border border-[#E2E8F0] dark:border-[#2D2825] text-xs font-bold">
              {dashboardMode === "client" ? (
                <>
                  <Briefcase size={13} className="text-[#76B900]" />
                  <span className="text-black dark:text-white">Client Portal</span>
                  <span className="text-[10px] text-[#1F2937] dark:text-[#94A3B8] font-medium">• Book Shoots</span>
                </>
              ) : (
                <>
                  <Camera size={13} className="text-[#76B900]" />
                  <span className="text-black dark:text-white">Creator Hub</span>
                  <span className="text-[10px] text-[#1F2937] dark:text-[#94A3B8] font-medium">• Take Gigs</span>
                </>
              )}
            </div>
          )}

          {/* Right cluster: User Profile + Notifications + Theme Toggle */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Visit Website */}
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border border-[#E2E8F0] dark:border-[#333] bg-white dark:bg-[#1C1816] text-xs font-semibold text-[#1F2937] dark:text-[#CBD5E1] hover:text-black dark:hover:text-white hover:border-[#CBD5E1] transition-all !no-underline"
              title="Return to public website"
            >
              <ArrowUpRight size={14} className="text-[#76B900]" />
              <span>Website</span>
            </Link>

            {/* Theme Toggle */}
            <ThemeToggle />

            {/* Refresh button */}
            <button
              type="button"
              onClick={loadDashboardData}
              disabled={refreshing}
              className="h-10 px-3 sm:px-3.5 rounded-xl border border-[#E2E8F0] dark:border-[#333] bg-white dark:bg-[#1C1816] text-xs font-semibold text-[#1F2937] dark:text-[#CBD5E1] hover:text-[#1E293B] dark:hover:text-white hover:border-[#CBD5E1] transition-all flex items-center gap-1.5"
            >
              <RefreshCw size={13} className={refreshing ? "animate-spin text-[#76B900]" : ""} />
              <span className="hidden md:inline">Refresh</span>
            </button>

            {/* Profile Dropdown Badge */}
            <div className="flex items-center gap-2 sm:gap-2.5 pl-2 border-l border-[#E2E8F0] dark:border-[#333]">
              <div className="h-9 w-9 rounded bg-[#76B900] text-black flex items-center justify-center font-extrabold text-xs">
                {user?.name ? user.name[0].toUpperCase() : "U"}
              </div>
              <div className="hidden lg:block text-left">
                <div className="text-xs font-bold text-black dark:text-white">{user?.name || "User"}</div>
                <div className="text-[10px] text-[#76B900] font-bold capitalize">
                  {user?.role === "admin"
                    ? `Admin • ${dashboardMode === "admin" ? "Workspace" : dashboardMode === "creator" ? "Creator Hub" : "Client View"}`
                    : (dashboardMode === "creator" ? "Creator Hub" : "Client Portal")}
                </div>
              </div>
              <ChevronDown size={14} className="text-[#334155] dark:text-[#94A3B8] hidden sm:block" />
            </div>
          </div>
        </header>

        {/* Global Toast Messages */}
        {successMsg && (
          <div className="mx-6 mt-4 p-3.5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 text-emerald-800 dark:text-emerald-300 rounded-xl text-xs font-semibold flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <CheckCircle size={15} className="text-emerald-600 dark:text-emerald-400" />
              <span>{successMsg}</span>
            </div>
            <button type="button" onClick={() => setSuccessMsg("")} className="hover:text-emerald-950 dark:hover:text-white font-bold">✕</button>
          </div>
        )}

        {error && (
          <div className="mx-6 mt-4 p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/40 text-rose-800 dark:text-rose-300 rounded-xl text-xs font-semibold flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-2">
              <AlertCircle size={15} className="text-rose-600 dark:text-rose-400" />
              <span>{error}</span>
            </div>
            <button type="button" onClick={() => setError("")} className="hover:text-rose-950 dark:hover:text-white font-bold">✕</button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* VIEW 0: ADMIN WORKSPACE CONTENT (dashboardMode === "admin") */}
        {/* ========================================================================= */}
        {dashboardMode === "admin" && (
          <AdminWorkspaceContent
            activeMenu={activeMenu}
            setActiveMenu={setActiveMenu}
            adminStats={adminStats}
            adminBookings={adminBookings}
            adminLeads={adminLeads}
            adminStaff={adminStaff}
            adminTasks={adminTasks}
            adminMarketplaceStats={adminMarketplaceStats}
            loadingAdminData={loadingAdminData}
            formatDate={formatDate}
            handleAssignBooking={handleAssignBooking}
            handleUpdateBookingStatus={handleUpdateBookingStatus}
            handleLaunchOrderToMarketplace={handleLaunchOrderToMarketplace}
            handleFulfillInHouse={handleFulfillInHouse}
            handleAcceptQuotation={handleAcceptQuotation}
            handleVerifyPayment={handleVerifyPayment}
            handleSettleCreatorPayout={handleSettleCreatorPayout}
            handleAssignLead={handleAssignLead}
            handleUpdateLeadStatus={handleUpdateLeadStatus}
            handleCreateTask={handleCreateTask}
            handleUpdateTaskStatus={handleUpdateTaskStatus}
            handleAssignTask={handleAssignTask}
            handleDeleteTask={handleDeleteTask}
            handleRegisterStaff={handleRegisterStaff}
            handleDeleteStaff={handleDeleteStaff}
            newTask={newTask}
            setNewTask={setNewTask}
            selectedTaskFiles={selectedTaskFiles}
            setSelectedTaskFiles={setSelectedTaskFiles}
            creatingTask={creatingTask}
            taskError={taskError}
            taskSuccess={taskSuccess}
            newStaff={newStaff}
            setNewStaff={setNewStaff}
            registeringStaff={registeringStaff}
            regError={regError}
            regSuccess={regSuccess}
          />
        )}

        {/* ========================================================================= */}
        {/* VIEW 1A: CREATOR DASHBOARD OVERVIEW (activeMenu === "dashboard") */}
        {/* ========================================================================= */}
        {activeMenu === "dashboard" && (
          <main className="p-6 md:p-8 space-y-8 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            {/* Heading Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">Creator Dashboard Overview</h1>
                  <span className="px-2 py-0.5 rounded bg-[#76B900]/20 text-[#76B900] text-[10px] font-extrabold uppercase">
                    Creator Hub
                  </span>
                </div>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Real-time gig marketplace analytics, take-home earnings, transparent 10% platform fee, and instant withdrawals.
                </p>
              </div>

              {/* Quick Actions */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowPostModal(true)}
                  className="h-10 px-4 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
                >
                  <PlusCircle size={15} />
                  <span>+ Post Shoot Order</span>
                </button>
              </div>
            </div>

            {/* ROW 1: DYNAMIC REVENUE (BAR CHART) & DYNAMIC CATEGORIES (DOUGHNUT) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Revenue / Earnings Card (2 Columns) */}
              <div className="lg:col-span-2 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Revenue & Earnings (Dynamic)</span>
                    <button type="button" onClick={() => setActiveMenu("earnings")} className="text-xs font-bold text-[#76B900] hover:underline">
                      View Payouts Ledger
                    </button>
                  </div>

                  <div className="flex items-baseline gap-3 mb-1">
                    <h2 className="text-2xl font-black text-black dark:text-white">
                      ₹{totalUserEarnings.toLocaleString()}
                    </h2>
                    <span className="inline-flex items-center text-[11px] font-bold text-[#76B900] gap-0.5">
                      <TrendingUp size={12} />
                      <span>{completedClaimed.length > 0 ? `+${completedClaimed.length} Completed Shoots` : "+12.4% vs last week"}</span>
                    </span>
                  </div>
                  <p className="text-[11px] text-[#334155] dark:text-[#94A3B8]">
                    Take-home earnings calculated from completed gigs • Pending in escrow: ₹{pendingEscrowPayout.toLocaleString()}
                  </p>
                </div>

                {/* Dynamic 12-Month Bar Chart with Live Moment & Scroll Animation */}
                <div className="mt-8 space-y-4">
                  <div className="h-44 flex items-end justify-between gap-1.5 sm:gap-2 px-2 border-b border-[#F1F5F9] dark:border-[#262626] pb-2">
                    {barChartData.map((bar, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1.5 h-full justify-end group relative">
                        {/* Hover Tooltip showing exact values */}
                        <div className="opacity-0 group-hover:opacity-100 transition-all duration-200 absolute -top-12 bg-black text-white text-[10px] px-2.5 py-1.5 rounded-lg shadow-xl pointer-events-none whitespace-nowrap z-30 border border-[#333] transform -translate-y-1 group-hover:translate-y-0">
                          <div className="font-bold text-[#76B900]">Month {bar.label}</div>
                          <div>{bar.volume > 0 ? `₹${bar.volume.toLocaleString()} (${bar.count} orders)` : "Active pipeline"}</div>
                        </div>

                        <div className="w-full flex items-end justify-center gap-1 h-full">
                          {/* Primary bar: Take-Home (90%) - Animated from height 0% on scroll/run */}
                          <motion.div
                            initial={{ height: "0%" }}
                            whileInView={{ height: bar.h1 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{
                              type: "spring",
                              stiffness: 85,
                              damping: 14,
                              delay: i * 0.045
                            }}
                            whileHover={{ y: -4, scaleX: 1.15 }}
                            className="w-2 sm:w-2.5 bg-[#76B900] rounded-t-sm shadow-sm transition-colors group-hover:bg-[#68A500] cursor-pointer"
                          />
                          {/* Secondary bar: Platform Fee (10%) - Animated */}
                          <motion.div
                            initial={{ height: "0%" }}
                            whileInView={{ height: bar.h2 }}
                            viewport={{ once: false, amount: 0.2 }}
                            transition={{
                              type: "spring",
                              stiffness: 80,
                              damping: 14,
                              delay: (i * 0.045) + 0.07
                            }}
                            whileHover={{ y: -3, scaleX: 1.15 }}
                            className="w-2 sm:w-2.5 bg-[#CBD5E1] dark:bg-[#333] rounded-t-sm transition-colors group-hover:bg-[#94A3B8] cursor-pointer"
                          />
                        </div>
                        <span className="text-[10px] text-[#334155] dark:text-[#94A3B8] font-medium group-hover:text-black dark:group-hover:text-white transition-colors">{bar.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Legend with Live Animation Pulse */}
                  <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#1F2937] dark:text-[#94A3B8]">
                    <div className="flex items-center gap-6">
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#76B900]" />
                        <span>Active Orders (Take-Home Pay 90%)</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#E2E8F0] dark:bg-[#333]" />
                        <span>Platform Commission (10%)</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#76B900]">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#76B900] opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#76B900]"></span>
                      </span>
                      <span>Live Pipeline Active</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic Shoot Categories Doughnut Chart (1 Column) */}
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Shoot Categories (Live Breakdown)</span>
                    <button type="button" onClick={() => setActiveMenu("marketplace")} className="text-xs font-bold text-[#76B900] hover:underline">
                      Explore Gigs
                    </button>
                  </div>
                  <p className="text-[11px] text-[#334155] dark:text-[#94A3B8]">Calculated across {allKnownOrders.length} total active & posted shoots</p>
                </div>

                {/* Dynamic SVG Doughnut with Animated Draw-in */}
                <div className="my-6 relative flex items-center justify-center">
                  <motion.svg
                    className="w-48 h-48 -rotate-90"
                    viewBox="0 0 100 100"
                    initial={{ rotate: -180, opacity: 0.6 }}
                    whileInView={{ rotate: -90, opacity: 1 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <circle cx="50" cy="50" r="38" stroke="#F1F5F9" strokeWidth="12" fill="none" className="dark:stroke-[#262626]" />

                    {doughnutSlices.map((slice, idx) => (
                      <motion.circle
                        key={idx}
                        cx="50"
                        cy="50"
                        r="38"
                        stroke={slice.color}
                        strokeWidth="12"
                        strokeDasharray={slice.dashArray}
                        fill="none"
                        strokeLinecap="round"
                        initial={{ strokeDashoffset: 239 }}
                        whileInView={{ strokeDashoffset: slice.dashOffset }}
                        viewport={{ once: false, amount: 0.3 }}
                        transition={{
                          duration: 1.3,
                          delay: idx * 0.15,
                          ease: [0.16, 1, 0.3, 1]
                        }}
                        className="transition-all hover:stroke-[14] cursor-pointer"
                        style={{ filter: `drop-shadow(0 0 3px ${slice.color}50)` }}
                      />
                    ))}
                  </motion.svg>

                  {/* Center Shoots Count */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <span className="text-2xl font-black text-black dark:text-white">
                      {allKnownOrders.length}
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-[#334155] dark:text-[#94A3B8] font-bold">Shoots</span>
                  </div>

                  {/* Dynamic Top Category floating badge with animated breathing float */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0, y: 10 }}
                    whileInView={{ scale: 1, opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    animate={{ y: [0, -4, 0] }}
                    transition={{
                      y: { repeat: Infinity, duration: 3, ease: "easeInOut" },
                      scale: { type: "spring", stiffness: 260, damping: 20, delay: 0.4 }
                    }}
                    className="absolute -top-1 -right-2 bg-black text-white p-2.5 rounded-xl shadow-xl text-[11px] z-10 border border-[#333]"
                  >
                    <div className="text-neutral-300 text-[9px] uppercase tracking-wider font-semibold">Top Category</div>
                    <div className="font-bold">{topCategory.label}</div>
                    <div className="font-extrabold text-[#76B900] text-xs">
                      {allKnownOrders.length > 0 ? `${topCategory.percentage}% of Shoots` : "0 Shoots"}
                    </div>
                  </motion.div>
                </div>

                {/* Dynamic Category Breakdown legend */}
                <div className="grid grid-cols-3 gap-2 text-center pt-2 border-t border-[#F1F5F9] dark:border-[#262626]">
                  {dynamicCategories.slice(0, 3).map((cat, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-center gap-1.5 text-[11px] text-[#1F2937] dark:text-[#94A3B8]">
                        <span className="h-2 w-2 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span className="truncate">{cat.label}</span>
                      </div>
                      <div className="font-black text-xs text-black dark:text-white mt-0.5">{cat.percentage}%</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* ROW 2: 4 QUICK-STAT KPI TILES WITH ANIMATED ENTRANCE & HOVER */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <motion.button
                type="button"
                onClick={() => setActiveMenu("marketplace")}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.05 }}
                whileHover={{ y: -3 }}
                className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] text-left hover:border-[#76B900]/70 transition-all shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Live Gig Orders</span>
                  <ShoppingBag size={18} className="text-[#76B900] group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-2xl font-black text-black dark:text-white mt-2">{availableOrders.length}</div>
                <div className="text-[11px] text-[#76B900] font-bold mt-0.5 flex items-center gap-1">
                  <span>Available to claim</span>
                  <ArrowRight size={11} />
                </div>
              </motion.button>

              <motion.button
                type="button"
                onClick={() => setActiveMenu("my-gigs")}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.12 }}
                whileHover={{ y: -3 }}
                className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] text-left hover:border-[#76B900]/70 transition-all shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">My Claimed Gigs</span>
                  <Camera size={18} className="text-[#76B900] group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-2xl font-black text-black dark:text-white mt-2">{myClaimedOrders.length}</div>
                <div className="text-[11px] text-[#1F2937] dark:text-[#94A3B8] font-bold mt-0.5">
                  {activeClaimed.length} Active • {completedClaimed.length} Done
                </div>
              </motion.button>

              {user?.role === "admin" ? (
                <motion.button
                  type="button"
                  onClick={() => handleSwitchMode("client")}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.19 }}
                  whileHover={{ y: -3 }}
                  className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] text-left hover:border-[#76B900]/70 transition-all shadow-sm group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Client Orders (Posted)</span>
                    <Briefcase size={18} className="text-[#76B900] group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="text-2xl font-black text-black dark:text-white mt-2">{myClientOrders.length}</div>
                  <div className="text-[11px] text-[#76B900] font-bold mt-0.5 flex items-center gap-1">
                    <span>Switch to Client Mode</span>
                    <ArrowRight size={11} />
                  </div>
                </motion.button>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: false, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: 0.19 }}
                  className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] text-left shadow-sm"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Escrow In-Progress</span>
                    <ShieldCheck size={18} className="text-[#76B900]" />
                  </div>
                  <div className="text-2xl font-black text-black dark:text-white mt-2">₹{pendingEscrowPayout.toLocaleString()}</div>
                  <div className="text-[11px] text-[#1F2937] dark:text-[#94A3B8] font-bold mt-0.5">
                    Secured for active shoots
                  </div>
                </motion.div>
              )}

              <motion.button
                type="button"
                onClick={() => setActiveMenu("earnings")}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.2 }}
                transition={{ duration: 0.45, delay: 0.26 }}
                whileHover={{ y: -3 }}
                className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] text-left hover:border-[#76B900]/70 transition-all shadow-sm group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Available Balance</span>
                  <Wallet size={18} className="text-[#76B900] group-hover:scale-110 transition-transform" />
                </div>
                <div className="text-2xl font-black text-black dark:text-white mt-2">₹{totalUserEarnings.toLocaleString()}</div>
                <div className="text-[11px] text-[#76B900] font-bold mt-0.5">
                  Instant UPI withdrawal
                </div>
              </motion.button>
            </div>

            

            {/* ROW 3: REVIEWS/TRUST, POPULAR SHOOTS, PLATFORM ORDERS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

              {/* Circular Trust Metrics */}
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#1E1B4B] dark:text-white">Creator Quality & Trust</span>
                  </div>
                  <p className="text-[11px] text-[#334155] dark:text-[#94A3B8]">Verified rating metrics across completed shoots</p>
                </div>

                <div className="my-6 flex items-center justify-center gap-3">
                  <CircularTrustGauge
                    percentage={98}
                    label="Delivery"
                    color="#6366F1"
                    textColor="text-[#4F46E5] dark:text-indigo-400"
                    size="md"
                    delay={0}
                  />
                  <CircularTrustGauge
                    percentage={95}
                    label="Client Trust"
                    color="#F97316"
                    textColor="text-[#EA580C] dark:text-orange-400"
                    size="lg"
                    delay={0.15}
                  />
                  <CircularTrustGauge
                    percentage={94}
                    label="Gear Score"
                    color="#0D9488"
                    textColor="text-[#0D9488] dark:text-teal-400"
                    size="md"
                    delay={0.3}
                  />
                </div>

                <div className="text-[11px] text-[#1F2937] dark:text-[#94A3B8] text-center border-t border-[#F1F5F9] dark:border-[#262626] pt-3">
                  100% payment escrow guarantee with instant 10% platform commission release.
                </div>
              </div>

              {/* Popular Shoot Types */}
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#1E1B4B] dark:text-white">Popular Shoot Types</span>
                  </div>
                  <p className="text-[11px] text-[#334155] dark:text-[#94A3B8]">High earning categories across the World</p>
                </div>

                <div className="my-4 space-y-3.5">
                  {[
                    { title: "Sunset Pre-Wedding", rate: "₹18,000", tag: "Lonavala / Alibaug", icon: "🌅" },
                    { title: "Traditional Wedding 2-Day", rate: "₹45,000", tag: "Thane / Mumbai", icon: "💍" },
                    { title: "Fashion Brand Lookbook", rate: "₹15,000", tag: "Bandra / BKC", icon: "👗" },
                    { title: "Cinematic Drone Teaser", rate: "₹16,000", tag: "Murbad / Pune", icon: "🚁" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-[#F8FAFC] dark:bg-[#1A1614] border border-[#E2E8F0] dark:border-[#333] flex items-center justify-center text-base">
                          {item.icon}
                        </div>
                        <div>
                          <div className="text-xs font-bold text-[#1E1B4B] dark:text-white">{item.title}</div>
                          <div className="text-[10px] text-[#334155] dark:text-[#94A3B8]">{item.tag}</div>
                        </div>
                      </div>
                      <div className="text-xs font-extrabold text-[#1E1B4B] dark:text-white">{item.rate}</div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowPostModal(true)}
                  className="w-full text-center text-xs font-semibold text-[#76B900] hover:underline pt-2 border-t border-[#F1F5F9] dark:border-[#262626]"
                >
                  + Book Custom Shoot Category
                </button>
              </div>

              {/* Platform Orders & Mini Trendline */}
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-[#1F2937] dark:text-[#A3B3C2]">Marketplace Orders</span>
                    <button type="button" onClick={() => setActiveMenu("marketplace")} className="text-xs font-semibold text-[#76B900] hover:underline">
                      View All
                    </button>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <h3 className="text-2xl font-black text-[#1E1B4B] dark:text-white">{availableOrders.length + myClaimedOrders.length}</h3>
                    <span className="text-[11px] font-bold text-[#76B900]">In Active Circulation</span>
                  </div>
                  <p className="text-[11px] text-[#334155] dark:text-[#94A3B8]">Orders in circulation across creators</p>
                </div>

                {/* Trend Line SVG with Animated Draw-in, Gradient Area Glow & Pulsing Radar Dot */}
                <div className="my-6 relative">
                  <svg className="w-full h-20 overflow-visible" viewBox="0 0 200 60">
                    <defs>
                      <linearGradient id="trendGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#76B900" stopOpacity="0.32" />
                        <stop offset="100%" stopColor="#76B900" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Area fill under curve that fades in smoothly */}
                    <motion.path
                      d="M 0 45 Q 30 50, 60 25 T 120 30 T 160 15 T 200 50 L 200 58 L 0 58 Z"
                      fill="url(#trendGradient)"
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ duration: 1.2, delay: 0.3 }}
                    />

                    {/* Base dotted reference line */}
                    <line x1="0" y1="58" x2="200" y2="58" stroke="#F1F5F9" strokeDasharray="3 3" className="dark:stroke-[#262626]" />

                    {/* Animated primary trend line */}
                    <motion.path
                      d="M 0 45 Q 30 50, 60 25 T 120 30 T 160 15 T 200 50"
                      fill="none"
                      stroke="#76B900"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
                      style={{ filter: "drop-shadow(0 2px 6px rgba(118, 185, 0, 0.35))" }}
                    />

                    {/* Expanding radar pulse wave at peak (W5: X=160, Y=15) */}
                    <motion.circle
                      cx="160"
                      cy="15"
                      r="8"
                      fill="none"
                      stroke="#76B900"
                      strokeWidth="1.5"
                      animate={{ scale: [1, 2.3], opacity: [0.85, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
                    />

                    {/* Center solid glowing point at peak */}
                    <motion.circle
                      cx="160"
                      cy="15"
                      r="4"
                      fill="#76B900"
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: false, amount: 0.3 }}
                      transition={{ delay: 0.8, type: "spring", stiffness: 300, damping: 15 }}
                      style={{ filter: "drop-shadow(0 0 6px #76B900)" }}
                    />
                  </svg>
                  <div className="flex justify-between text-[10px] text-[#334155] dark:text-[#94A3B8] px-1 mt-1">
                    <span>W1</span>
                    <span>W2</span>
                    <span>W3</span>
                    <span>W4</span>
                    <span className="text-[#76B900] font-bold">W5 (Peak)</span>
                    <span>W6</span>
                  </div>
                </div>

                <div className="text-xs text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-between border-t border-[#F1F5F9] dark:border-[#262626] pt-3">
                  <span>Commission Model:</span>
                  <span className="font-bold text-[#76B900]">Flat 10% Platform Fee</span>
                </div>
              </div>

            </div>

            {/* ROW 4: RECENT LIVE ORDERS SPOTLIGHT */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-black text-black dark:text-white">Recent Live Marketplace Gigs</h2>
                  <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">Latest client requirements ready for verified creators to claim.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMenu("marketplace")}
                  className="text-xs font-bold text-[#76B900] hover:underline flex items-center gap-1"
                >
                  <span>View All ({availableOrders.length})</span>
                  <ArrowRight size={13} />
                </button>
              </div>

              {availableOrders.length === 0 ? (
                <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-dashed border-[#CBD5E1] dark:border-[#333] p-8 text-center space-y-2">
                  <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">No open gigs in marketplace right now.</p>
                  <button
                    type="button"
                    onClick={() => setShowPostModal(true)}
                    className="px-4 py-2 bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-bold rounded"
                  >
                    + Post Shoot Order
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {availableOrders.slice(0, 3).map((order) => {
                    const clientBudget = order.totalPrice || order.budget || 0;
                    const commissionFee = order.platformFee ?? Math.round(clientBudget * 0.10);
                    const creatorPayout = order.freelancerPayout ?? Math.max(0, clientBudget - commissionFee);

                    return (
                      <div
                        key={order._id}
                        className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-5 shadow-sm hover:border-[#76B900]/60 hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-2">
                            <span className="px-2.5 py-0.5 bg-[#76B900]/15 text-black dark:text-[#76B900] text-[10px] font-bold uppercase tracking-wider border border-[#76B900]/30 rounded">
                              {order.eventType ? order.eventType.replace("-", " ") : "Shoot"}
                            </span>
                            <OrderCountdown expiresAt={order.expiresAt} />
                          </div>

                          <div>
                            <h3 className="text-sm font-bold text-black dark:text-white line-clamp-1">{order.title}</h3>
                            <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] line-clamp-2 mt-1">"{order.message || 'Professional shoot needed'}"</p>
                          </div>

                          <div className="space-y-1 text-xs text-[#1F2937] dark:text-[#94A3B8] pt-2 border-t border-[#F1F5F9] dark:border-[#262626]">
                            <div className="flex items-center gap-2">
                              <MapPin size={13} className="text-[#76B900] shrink-0" />
                              <span className="truncate">{order.eventLocation}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar size={13} className="text-[#76B900] shrink-0" />
                              <span>{order.eventDate ? new Date(order.eventDate).toLocaleDateString("en-IN") : "Flexible"}</span>
                            </div>
                          </div>

                          <div className="p-2.5 bg-[#F8FAFC] dark:bg-[#181513] rounded-xl border border-[#E2E8F0] dark:border-[#2D2825] flex justify-between items-center text-xs">
                            <span className="text-[#1F2937] dark:text-[#94A3B8]">Creator Payout:</span>
                            <span className="font-extrabold text-sm text-[#76B900]">₹{creatorPayout.toLocaleString()}</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedOrderToClaim(order)}
                          className="mt-4 w-full h-9 bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold uppercase transition-all flex items-center justify-center gap-1.5 shadow-sm rounded"
                        >
                          <Camera size={13} />
                          <span>Claim Order</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* VIEW 1B: CLIENT DASHBOARD OVERVIEW (activeMenu === "client-dashboard") */}
        {/* ========================================================================= */}
        {activeMenu === "client-dashboard" && (
          <main className="p-6 md:p-8 space-y-8 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            {/* Heading Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">Client Dashboard: My Shoots & Bookings</h1>
                  <span className="px-2 py-0.5 rounded bg-black text-white dark:bg-white dark:text-black text-[10px] font-extrabold uppercase">
                    Client Mode
                  </span>
                </div>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Track your photoshoot requirements, see assigned professional photographers, and manage shoot delivery.
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowPostModal(true)}
                  className="h-10 px-4 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
                >
                  <PlusCircle size={15} />
                  <span>+ Book / Post Shoot Order</span>
                </button>
              </div>
            </div>

            {/* Client KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Total Shoots Booked</span>
                <div className="text-2xl font-black text-black dark:text-white mt-2">{myClientOrders.length}</div>
                <div className="text-[11px] text-[#76B900] font-bold mt-0.5">Lifetime requests</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-amber-500/30 dark:border-amber-500/20 shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Under Studio Review</span>
                <div className="text-2xl font-black text-amber-600 dark:text-amber-400 mt-2">{clientPendingOrders.length}</div>
                <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] mt-0.5">Admin approval pending</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Live on Creator Hub</span>
                <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400 mt-2">{clientOpenOrders.length}</div>
                <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] mt-0.5">Visible to creators</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Assigned / In Progress</span>
                <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-2">{clientClaimedOrders.length}</div>
                <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] mt-0.5">Creators actively shooting</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Escrow Protected Budget</span>
                <div className="text-2xl font-black text-[#76B900] mt-2">₹{clientTotalBudgetSecured.toLocaleString()}</div>
                <div className="text-[11px] text-[#76B900] font-bold mt-0.5 flex items-center gap-1">
                  <ShieldCheck size={12} />
                  <span>100% Escrow safe</span>
                </div>
              </div>
            </div>

            {/* Active Shoots Pipeline Section */}
            <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-base font-black text-black dark:text-white">Your Shoot Pipeline & Assigned Creators</h2>
                  <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">Current status of shoots you have posted on COREGIG.</p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMenu("my-orders")}
                  className="text-xs font-bold text-[#76B900] hover:underline"
                >
                  Manage All ({myClientOrders.length})
                </button>
              </div>

              {myClientOrders.length === 0 ? (
                <div className="p-10 border border-dashed border-[#CBD5E1] dark:border-[#333] rounded-2xl text-center space-y-3">
                  <Briefcase size={36} className="mx-auto text-[#334155] dark:text-[#94A3B8]" />
                  <h3 className="text-sm font-bold text-black dark:text-white">You haven't posted any shoots yet</h3>
                  <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] max-w-sm mx-auto">
                    Post your pre-wedding, wedding, portrait, or commercial shoot. Verified photographers will claim and coordinate with you directly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setShowPostModal(true)}
                    className="px-5 py-2.5 bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold rounded"
                  >
                    + Book Your First Shoot
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {myClientOrders.slice(0, 4).map((order) => {
                    const isClaimed = order.status === "claimed" || order.status === "confirmed";
                    const isCompleted = order.status === "completed";
                    const isOpen = order.status === "open";
                    const photographer = order.claimedBy;

                    return (
                      <div
                        key={order._id}
                        className="p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#262626] bg-[#F8FAFC] dark:bg-[#181513] space-y-3"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-black dark:text-white line-clamp-1">{order.title}</span>
                          <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                            isOpen
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300"
                              : isClaimed
                              ? "bg-indigo-100 text-indigo-800 dark:bg-indigo-950/40 dark:text-indigo-300"
                              : isCompleted
                              ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300"
                              : "bg-neutral-100 text-neutral-600"
                          }`}>
                            {isOpen ? "Awaiting Photographer" : isClaimed ? "Photographer Assigned" : isCompleted ? "Completed" : "Cancelled"}
                          </span>
                        </div>

                        <div className="text-xs text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-between">
                          <span>{order.eventLocation} • {order.eventDate ? new Date(order.eventDate).toLocaleDateString("en-IN") : "Flexible"}</span>
                          <span className="font-extrabold text-black dark:text-white">₹{(order.totalPrice || order.budget || 0).toLocaleString()}</span>
                        </div>

                        {/* Unlocked Creator info if claimed */}
                        {isClaimed && photographer && (
                          <div className="p-3 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626] flex items-center justify-between gap-2">
                            <div>
                              <div className="text-[10px] text-[#76B900] font-bold uppercase">Assigned Creator</div>
                              <div className="text-xs font-bold text-black dark:text-white">{photographer.name || "Photographer"}</div>
                            </div>
                            {photographer.phone && (
                              <div className="flex gap-1.5">
                                <a
                                  href={`tel:${photographer.phone}`}
                                  className="h-8 px-2.5 rounded-lg bg-[#4F46E5] text-white text-[11px] font-bold flex items-center gap-1 !no-underline"
                                >
                                  <Phone size={11} />
                                  <span>Call</span>
                                </a>
                                <a
                                  href={`https://wa.me/${photographer.phone.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(photographer.name || "there")}%2C%20regarding%20my%20photoshoot%20booking%20on%20COREGIG!`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="h-8 px-2.5 rounded-lg bg-[#25D366] text-white text-[11px] font-bold flex items-center gap-1 !no-underline"
                                >
                                  <MessageCircle size={11} />
                                  <span>WhatsApp</span>
                                </a>
                              </div>
                            )}
                          </div>
                        )}

                        {isOpen && (
                          <div className="flex items-center justify-between pt-1">
                            <OrderCountdown expiresAt={order.expiresAt} />
                            <button
                              type="button"
                              onClick={() => handleCancelOrder(order._id)}
                              className="text-xs font-bold text-rose-600 hover:underline"
                            >
                              Cancel Order
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Popular Packages Quick-Booking Row */}
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-black text-black dark:text-white">Popular Packages & Shoots Across the World</h2>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">1-click curated shoots with verified professional photographers.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  {
                    title: "Sunset Pre-Wedding Lonavala",
                    category: "pre-wedding",
                    budget: 18000,
                    icon: "🌅",
                    loc: "Lonavala / Khandala",
                    desc: "Candid couple shoot, 2 outfit changes, drone teaser"
                  },
                  {
                    title: "Grand 2-Day Wedding Ceremony",
                    category: "wedding",
                    budget: 45000,
                    icon: "💍",
                    loc: "Thane / Mumbai",
                    desc: "Traditional rituals, high-res deliverables, candid coverage"
                  },
                  {
                    title: "Fashion Brand Lookbook",
                    category: "commercial",
                    budget: 15000,
                    icon: "👗",
                    loc: "BKC / Bandra",
                    desc: "Studio or outdoor commercial shoot, model catalog"
                  },
                  {
                    title: "Cinematic 4K Drone Teaser",
                    category: "cinematography",
                    budget: 16000,
                    icon: "🚁",
                    loc: "Pune / Murbad",
                    desc: "Licensed drone pilot, 60-second Instagram cinematic reel"
                  }
                ].map((pkg, i) => (
                  <div
                    key={i}
                    className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm flex flex-col justify-between hover:border-[#76B900] transition-all"
                  >
                    <div className="space-y-2">
                      <div className="text-2xl">{pkg.icon}</div>
                      <h3 className="text-sm font-black text-black dark:text-white">{pkg.title}</h3>
                      <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">{pkg.desc}</p>
                      <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] font-medium">{pkg.loc}</div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-[#F1F5F9] dark:border-[#262626] flex items-center justify-between">
                      <span className="text-sm font-black text-[#76B900]">₹{pkg.budget.toLocaleString()}</span>
                      <button
                        type="button"
                        onClick={() => handlePreFillPackage(pkg.title, pkg.category, pkg.budget, pkg.loc)}
                        className="px-3 py-1.5 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-bold"
                      >
                        Book Package
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Escrow Guarantee Banner */}
            <div className="p-6 bg-[#F8FAFC] dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] flex flex-col md:flex-row items-center gap-6">
              <div className="h-16 w-16 rounded-2xl bg-[#76B900]/15 border border-[#76B900]/30 flex items-center justify-center shrink-0 text-[#76B900]">
                <ShieldCheck size={36} />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-extrabold text-black dark:text-white">100% Client Money Protection Guarantee</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] leading-relaxed">
                  When you book a photoshoot, your budget is securely held in platform escrow. Photographers are only paid when you mark the shoot completed and confirm satisfaction.
                </p>
              </div>
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* VIEW 2: LIVE GIG ORDERS MARKETPLACE (activeMenu === "marketplace") */}
        {/* ========================================================================= */}
        {activeMenu === "marketplace" && (
          <main className="p-6 md:p-8 space-y-6 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            {/* Page Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">Live Gig Orders (Marketplace)</h1>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Live requirements and creative gigs across the World. Claim gigs before expiry to unlock full client details.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowPostModal(true)}
                  className="h-10 px-4 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
                >
                  <PlusCircle size={15} />
                  <span>+ Post Shoot Order</span>
                </button>
              </div>
            </div>

            {/* Filter Pills & Sorting Bar */}
            <div className="p-4 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              {/* Category Pills */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
                {[
                  { key: "all", label: "All Gigs" },
                  { key: "pre-wedding", label: "Pre-Wedding" },
                  { key: "wedding", label: "Wedding" },
                  { key: "commercial", label: "Commercial" },
                  { key: "cinematography", label: "Cinematography" },
                  { key: "portrait", label: "Portrait" }
                ].map(cat => (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setFilterCategory(cat.key)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                      filterCategory === cat.key
                        ? "bg-[#76B900] text-black shadow-sm"
                        : "bg-[#F8FAFC] dark:bg-[#1A1614] text-[#1F2937] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#333] hover:border-[#76B900]"
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Sort selector */}
              <div className="flex items-center gap-2 self-end md:self-auto shrink-0">
                <span className="text-xs text-[#334155] dark:text-[#94A3B8]">Sort by:</span>
                <select
                  value={marketplaceSort}
                  onChange={(e) => setMarketplaceSort(e.target.value)}
                  className="h-9 px-3 rounded-xl border border-[#E2E8F0] dark:border-[#333] bg-[#F8FAFC] dark:bg-[#1A1614] text-xs font-semibold text-[#1E293B] dark:text-white outline-none"
                >
                  <option value="expiring">Expiring Soonest</option>
                  <option value="highest">Highest Budget</option>
                  <option value="lowest">Lowest Budget</option>
                </select>
              </div>
            </div>

            {/* Marketplace Grid */}
            {loading ? (
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-12 text-center text-xs text-[#1F2937] dark:text-[#CBD5E1]">
                Loading available marketplace gigs...
              </div>
            ) : filteredAvailableOrders.length === 0 ? (
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-dashed border-[#CBD5E1] dark:border-[#333] p-12 text-center space-y-3">
                <Camera size={36} className="mx-auto text-[#334155] dark:text-[#94A3B8]" />
                <h3 className="text-sm font-bold text-black dark:text-white">No active orders match your criteria</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] max-w-sm mx-auto">
                  Try changing category filters or search query, or post a new shoot order.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilterCategory("all");
                    setSearchQuery("");
                  }}
                  className="px-4 py-2 bg-[#76B900] text-black text-xs font-bold rounded"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredAvailableOrders.map((order) => {
                  const clientBudget = order.totalPrice || order.budget || 0;
                  const commissionFee = order.platformFee ?? Math.round(clientBudget * 0.10);
                  const creatorPayout = order.freelancerPayout ?? Math.max(0, clientBudget - commissionFee);
                  const isOwnOrder = order.client === user?._id || order.customerEmail === user?.email;

                  return (
                    <div
                      key={order._id}
                      className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-5 shadow-sm hover:border-[#76B900]/60 hover:shadow-md transition-all flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 bg-[#76B900]/15 text-black dark:text-[#76B900] text-[10px] font-bold uppercase tracking-wider border border-[#76B900]/30 rounded">
                            {order.eventType ? order.eventType.replace("-", " ") : "Shoot"}
                          </span>
                          <OrderCountdown expiresAt={order.expiresAt} />
                        </div>

                        <div>
                          <h3 className="text-sm font-bold text-black dark:text-white line-clamp-1">{order.title}</h3>
                          {order.message && (
                            <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] line-clamp-2 mt-1">"{order.message}"</p>
                          )}
                        </div>

                        <div className="space-y-1.5 text-xs text-[#1F2937] dark:text-[#94A3B8] pt-2 border-t border-[#F1F5F9] dark:border-[#262626]">
                          <div className="flex items-center gap-2">
                            <MapPin size={13} className="text-[#76B900] shrink-0" />
                            <span className="truncate">{order.eventLocation}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar size={13} className="text-[#76B900] shrink-0" />
                            <span>
                              {order.eventDate ? new Date(order.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Flexible"}
                              {" • "}
                              {order.eventDuration || "Full Day"}
                            </span>
                          </div>
                        </div>

                        <div className="p-3 bg-[#F8FAFC] dark:bg-[#181513] rounded-xl border border-[#E2E8F0] dark:border-[#2D2825] text-xs space-y-1">
                          <div className="flex justify-between text-[#1F2937] dark:text-[#94A3B8]">
                            <span>Client Budget:</span>
                            <span className="font-semibold text-black dark:text-white">₹{clientBudget.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between text-[#334155] dark:text-[#94A3B8] text-[11px]">
                            <span>10% Platform Cut:</span>
                            <span>-₹{commissionFee.toLocaleString()}</span>
                          </div>
                          <div className="flex justify-between border-t border-[#E2E8F0] dark:border-[#2D2825] pt-1 font-bold">
                            <span className="text-[#76B900]">Creator Take-Home:</span>
                            <span className="text-sm text-[#76B900] font-black">₹{creatorPayout.toLocaleString()}</span>
                          </div>
                        </div>
                      </div>

                      {isOwnOrder ? (
                        <div className="mt-4 w-full h-10 bg-[#F1F5F9] dark:bg-[#221B17] text-[#1F2937] dark:text-[#94A3B8] text-xs font-bold rounded flex items-center justify-center border border-[#E2E8F0] dark:border-[#333]">
                          Posted by You (Your Shoot)
                        </div>
                      ) : dashboardMode === "client" ? (
                        <button
                          type="button"
                          onClick={() => handlePreFillPackage(`Similar to: ${order.title}`, order.category || "photography", clientBudget, order.eventLocation || "Thane / Mumbai")}
                          className="mt-4 w-full h-10 bg-[#76B900]/15 hover:bg-[#76B900] text-black dark:text-[#76B900] hover:text-black text-xs font-black rounded flex items-center justify-center gap-1.5 border border-[#76B900]/30 transition-all"
                        >
                          <PlusCircle size={13} />
                          <span>Book Similar Service</span>
                        </button>
                      ) : (
                        <div className="mt-4 space-y-2">
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedOrderToQuote(order);
                                setQuoteFormData({
                                  quotedPrice: order.totalPrice || order.budget || "",
                                  deliverables: "High-res outputs, color-graded delivery, 2-day turnaround",
                                  equipment: "Cinema 4K Camera + Lighting",
                                  estimatedDays: 2,
                                  message: "Ready to take up this shoot with premium quality and reliable delivery."
                                });
                              }}
                              className="h-10 px-2 bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 shadow-sm rounded"
                            >
                              <FileText size={13} />
                              <span>Submit Quote</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => setSelectedOrderToClaim(order)}
                              className="h-10 px-2 bg-[#1E1B4B] dark:bg-[#221B17] hover:bg-black text-white text-xs font-bold transition-all flex items-center justify-center gap-1 rounded border border-[#382C24]"
                            >
                              <Check size={13} className="text-[#76B900]" />
                              <span>Instant Claim</span>
                            </button>
                          </div>
                          {(order.quotesCount > 0 || (order.quotations && order.quotations.length > 0)) && (
                            <div className="text-[11px] text-center text-[#1F2937] dark:text-[#94A3B8]">
                              <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                {order.quotesCount || order.quotations.length} Proposal{(order.quotesCount || order.quotations.length) > 1 ? 's' : ''} submitted
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        )}

        {/* ========================================================================= */}
        {/* VIEW 3: MY CLAIMED GIGS (activeMenu === "my-gigs") */}
        {/* ========================================================================= */}
        {activeMenu === "my-gigs" && (
          <main className="p-6 md:p-8 space-y-6 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">My Claimed Photoshoots</h1>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Photoshoots claimed by you. Client contacts are unlocked below. Mark completed to receive guaranteed payout.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveMenu("marketplace")}
                className="h-10 px-4 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
              >
                <ShoppingBag size={15} />
                <span>Browse More Gigs</span>
              </button>
            </div>

            {/* Claimed Stats KPI Banner */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Total Claimed</div>
                <div className="text-xl font-black text-black dark:text-white mt-1">{myClaimedOrders.length}</div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Active / In Progress</div>
                <div className="text-xl font-black text-indigo-600 dark:text-indigo-400 mt-1">{activeClaimed.length}</div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Completed Shoots</div>
                <div className="text-xl font-black text-[#76B900] mt-1">{completedClaimed.length}</div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Earned Payout</div>
                <div className="text-xl font-black text-[#76B900] mt-1">₹{totalUserEarnings.toLocaleString()}</div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2">
              {[
                { key: "all", label: `All Gigs (${myClaimedOrders.length})` },
                { key: "active", label: `Active (${activeClaimed.length})` },
                { key: "completed", label: `Completed (${completedClaimed.length})` }
              ].map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setMyGigsStatusFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    myGigsStatusFilter === tab.key
                      ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                      : "bg-white dark:bg-[#12100E] text-[#1F2937] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#262626]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Claimed Orders List */}
            {filteredMyClaimedOrders.length === 0 ? (
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-dashed border-[#CBD5E1] dark:border-[#333] p-12 text-center space-y-3">
                <Camera size={36} className="mx-auto text-[#334155] dark:text-[#94A3B8]" />
                <h3 className="text-sm font-bold text-black dark:text-white">No claimed orders found in this view</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] max-w-sm mx-auto">
                  Browse open shoots in the marketplace and click "Claim Order" to add them to your schedule.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveMenu("marketplace")}
                  className="px-4 py-2 bg-[#76B900] text-black text-xs font-bold rounded"
                >
                  Go to Marketplace
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredMyClaimedOrders.map((order) => {
                  const isCompleted = order.status === "completed";
                  const payout = order.freelancerPayout || (order.budget ? Math.round(order.budget * 0.9) : 0);
                  const clientName = order.customerName || order.client?.name || "Client";
                  const clientPhone = order.customerPhone || order.client?.phone;
                  const clientEmail = order.customerEmail || order.client?.email;

                  return (
                    <div
                      key={order._id}
                      className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-5 shadow-sm space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-black dark:text-white">{order.title}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isCompleted
                            ? "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                            : "bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300"
                        }`}>
                          {isCompleted ? "✓ Completed & Paid" : "In Progress"}
                        </span>
                      </div>

                      <div className="text-xs text-[#1F2937] dark:text-[#94A3B8] space-y-1">
                        <div className="flex items-center gap-2">
                          <MapPin size={13} className="text-[#76B900] shrink-0" />
                          <span>{order.eventLocation}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={13} className="text-[#76B900] shrink-0" />
                          <span>
                            {order.eventDate ? new Date(order.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Flexible"}
                            {" • "}{order.eventDuration || "Full Day"}
                          </span>
                        </div>
                      </div>

                      {/* CLIENT CONTACT CARD (Locked until advance payment is verified) */}
                      {(() => {
                        const unlocked = Boolean(order.contactUnlocked && !order.contactMasked && clientPhone);
                        const advAmt = Math.round(((order.sellingPrice || order.totalPrice || order.budget || 0) * (order.advancePercent ?? 30)) / 100);
                        return unlocked ? (
                          <div className="p-3.5 bg-[#F8FAFC] dark:bg-[#181513] rounded-xl border border-[#76B900]/35 space-y-2">
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#76B900]">
                              <ShieldCheck size={12} />
                              <span>Unlocked Client Contact</span>
                            </div>
                            <div className="text-xs font-bold text-black dark:text-white">{clientName}</div>
                            <div className="text-xs text-[#1F2937] dark:text-[#94A3B8]">
                              Phone: {clientPhone} {clientEmail ? `• ${clientEmail}` : ""}
                            </div>

                            <div className="flex flex-wrap gap-2 pt-1">
                              <a
                                href={`tel:${clientPhone}`}
                                className="px-3 py-1.5 rounded-lg bg-[#4F46E5] text-white font-bold text-xs hover:bg-[#4338CA] !no-underline flex items-center gap-1.5"
                              >
                                <Phone size={12} />
                                <span>Call Client</span>
                              </a>
                              <a
                                href={`https://wa.me/${clientPhone.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(clientName)}%2C%20I%20claimed%20your%20photoshoot%20booking%20on%20COREGIG!`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-bold text-xs hover:bg-[#1EBE5D] !no-underline flex items-center gap-1.5"
                              >
                                <MessageCircle size={12} />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div className="p-3.5 bg-amber-50/70 dark:bg-amber-950/20 rounded-xl border border-amber-300/60 dark:border-amber-800/40 space-y-2">
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                              <Lock size={12} />
                              <span>Contact Protected by COREGIG</span>
                            </div>
                            <div className="text-xs font-bold text-black dark:text-white">{clientName}</div>
                            <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                              Client phone &amp; email are hidden until the client pays the advance
                              {advAmt > 0 ? ` (₹${advAmt.toLocaleString()})` : ""}. Need coordination right now? Message COREGIG Studio Desk.
                            </p>
                            <a
                              href={`https://wa.me/918830331309?text=Hi%20COREGIG%20Admin%2C%20I%20claimed%20the%20order%20"${encodeURIComponent(order.title || order.eventType || "Booking")}"%20and%20need%20coordination%20help.`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-bold text-xs hover:bg-[#1EBE5D] !no-underline"
                            >
                              <MessageCircle size={12} />
                              <span>Contact COREGIG Desk</span>
                            </a>
                          </div>
                        );
                      })()}

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#F1F5F9] dark:border-[#262626]">
                        <div className="text-xs">
                          <span className="text-[#1F2937] dark:text-[#94A3B8]">Your Take-Home Pay: </span>
                          <span className="font-extrabold text-sm text-[#76B900]">₹{payout.toLocaleString()}</span>
                        </div>

                        {!isCompleted && (() => {
                          const cTotal = order.sellingPrice || order.totalPrice || order.budget || 0;
                          const cPaid = order.advancePaid || 0;
                          const cDue = Math.max(0, cTotal - cPaid);
                          const cFullyPaid = order.paymentStatus === "fully_paid" || (cTotal > 0 && cDue <= 0);
                          return cFullyPaid ? (
                            <button
                              type="button"
                              onClick={() => handleCompleteOrder(order._id)}
                              className="px-3.5 py-1.5 rounded bg-[#76B900] hover:bg-[#68A500] text-black font-extrabold text-xs shadow-sm cursor-pointer"
                            >
                              Mark Completed &amp; Request Payout
                            </button>
                          ) : (
                            <span
                              title="Client must complete 100% payment before this order can be marked completed."
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-500 font-bold text-[11px] cursor-not-allowed select-none"
                            >
                              <Lock size={12} />
                              <span>Awaiting Payment (₹{cDue.toLocaleString()} due)</span>
                            </span>
                          );
                        })()}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        )}

        {/* ========================================================================= */}
        {/* VIEW 4: CLIENT ORDERS POSTED (activeMenu === "my-orders") */}
        {/* ========================================================================= */}
        {activeMenu === "my-orders" && (
          <main className="p-6 md:p-8 space-y-6 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">Client Orders (Posted by You)</h1>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Track your published shoot requirements, see when photographers claim your gig, and contact assigned creators.
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowPostModal(true)}
                className="h-10 px-4 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold shadow-sm transition-all flex items-center gap-2"
              >
                <PlusCircle size={15} />
                <span>+ Post Another Shoot Order</span>
              </button>
            </div>

            {/* Client Orders KPI Summary */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Total Orders Posted</div>
                <div className="text-xl font-black text-black dark:text-white mt-1">{myClientOrders.length}</div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-amber-500/30 dark:border-amber-500/20">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Under Studio Review</div>
                <div className="text-xl font-black text-amber-600 dark:text-amber-400 mt-1">
                  {clientPendingOrders.length}
                </div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Live on Marketplace</div>
                <div className="text-xl font-black text-emerald-600 dark:text-emerald-400 mt-1">
                  {clientOpenOrders.length}
                </div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Claimed by Creator</div>
                <div className="text-xl font-black text-[#76B900] mt-1">
                  {clientClaimedOrders.length}
                </div>
              </div>
              <div className="p-4 bg-white dark:bg-[#12100E] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                <div className="text-xs text-[#334155] dark:text-[#94A3B8] font-bold">Completed Shoots</div>
                <div className="text-xl font-black text-black dark:text-white mt-1">
                  {clientCompletedOrders.length}
                </div>
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {[
                { key: "all", label: `All (${myClientOrders.length})` },
                { key: "pending", label: `Under Review (${clientPendingOrders.length})` },
                { key: "open", label: `Live on Market (${clientOpenOrders.length})` },
                { key: "claimed", label: `Claimed (${clientClaimedOrders.length})` },
                { key: "completed", label: `Completed (${clientCompletedOrders.length})` },
                { key: "cancelled", label: `Cancelled (${myClientOrders.filter(o => o.status === "cancelled").length})` }
              ].map(tab => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setClientOrdersFilter(tab.key)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    clientOrdersFilter === tab.key
                      ? "bg-black text-white dark:bg-white dark:text-black shadow-sm"
                      : "bg-white dark:bg-[#12100E] text-[#1F2937] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#262626]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Posted Orders Grid */}
            {filteredClientOrders.length === 0 ? (
              <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-dashed border-[#CBD5E1] dark:border-[#333] p-12 text-center space-y-3">
                <Briefcase size={36} className="mx-auto text-[#334155] dark:text-[#94A3B8]" />
                <h3 className="text-sm font-bold text-black dark:text-white">No posted orders in this tab</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] max-w-sm mx-auto">
                  Post your photoshoot gig requirement on COREGIG and top creators will claim it.
                </p>
                <button
                  type="button"
                  onClick={() => setShowPostModal(true)}
                  className="px-4 py-2 bg-[#76B900] text-black text-xs font-bold rounded"
                >
                  + Post New Shoot Order
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {filteredClientOrders.map((order) => {
                  const isClaimed = order.status === "claimed" || order.status === "confirmed" || order.status === "in_progress";
                  const isCompleted = order.status === "completed";
                  const isPendingLaunch = order.status === "pending" || !order.isLaunched;
                  const isOpen = order.status === "open" && order.isLaunched;
                  const photographer = order.claimedBy;

                  return (
                    <div
                      key={order._id}
                      className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-5 shadow-sm space-y-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-black text-black dark:text-white line-clamp-1">{order.title}</span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                          isPendingLaunch
                            ? "bg-amber-100 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300"
                            : isOpen
                            ? "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                            : isClaimed
                            ? "bg-indigo-100 dark:bg-indigo-950/40 text-indigo-800 dark:text-indigo-300"
                            : isCompleted
                            ? "bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300"
                            : "bg-neutral-100 dark:bg-neutral-800 text-[#1F2937] dark:text-[#CBD5E1]"
                        }`}>
                          {isPendingLaunch
                            ? "🟡 Under Admin Review"
                            : isOpen
                            ? "🟢 Live on Marketplace"
                            : isClaimed
                            ? "Claimed by Creator"
                            : isCompleted
                            ? "Completed"
                            : "Cancelled"}
                        </span>
                      </div>

                      <div className="text-xs text-[#1F2937] dark:text-[#94A3B8] space-y-1">
                        <div className="flex items-center gap-2">
                          <MapPin size={13} className="text-[#76B900] shrink-0" />
                          <span>{order.eventLocation}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={13} className="text-[#76B900] shrink-0" />
                          <span>
                            {order.eventDate ? new Date(order.eventDate).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" }) : "Flexible"}
                            {" • "}{order.eventDuration || "Full Day"}
                          </span>
                        </div>
                      </div>

                      {(() => {
                        const orderTotal = order.sellingPrice || order.totalPrice || order.budget || 0;
                        const orderPaid = order.advancePaid || 0;
                        const orderBalance = Math.max(0, orderTotal - orderPaid);
                        const advPct = order.advancePercent ?? 30;
                        const hasPendingVerify = (order.payments || []).some(p => p.status === "pending_verification" && p.method !== "razorpay");
                        const isCancelled = order.status === "cancelled" || order.status === "expired";

                        return (
                          <div className="p-3.5 bg-[#F8FAFC] dark:bg-[#181513] rounded-xl border border-[#E2E8F0] dark:border-[#262626] space-y-2.5 text-xs">
                            <div className="flex justify-between items-center">
                              <span className="text-[#1F2937] dark:text-[#94A3B8]">Total Order Price:</span>
                              <span className="font-black text-black dark:text-white">₹{orderTotal.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between items-center text-[11px]">
                              <span className="text-[#1F2937] dark:text-[#94A3B8]">
                                Paid ({order.paymentStatus === "fully_paid" ? "100%" : orderPaid > 0 ? "Advance Paid" : `${advPct}% Advance Due`}):
                              </span>
                              <span className="font-bold text-[#76B900]">
                                ₹{orderPaid.toLocaleString()}
                                {orderBalance > 0 && (
                                  <span className="text-amber-500 font-semibold"> &bull; ₹{orderBalance.toLocaleString()} due</span>
                                )}
                              </span>
                            </div>

                            {/* Progress bar */}
                            <div className="w-full h-1.5 rounded-full bg-[#E2E8F0] dark:bg-[#262626] overflow-hidden">
                              <div
                                className="h-full bg-[#76B900] transition-all duration-300"
                                style={{ width: `${orderTotal > 0 ? Math.min(100, Math.round((orderPaid / orderTotal) * 100)) : 0}%` }}
                              />
                            </div>

                            {hasPendingVerify && (
                              <div className="text-[11px] font-semibold text-amber-500 flex items-center gap-1.5">
                                <Clock size={12} />
                                <span>UPI payment submitted — awaiting Admin verification</span>
                              </div>
                            )}

                            {!isCancelled && orderBalance > 0 && !hasPendingVerify && (
                              <div className="flex gap-2 pt-0.5">
                                {orderPaid === 0 ? (
                                  <button
                                    type="button"
                                    onClick={() => openClientPaymentModal(order, "advance")}
                                    className="flex-1 py-2 rounded-lg bg-[#76B900] hover:bg-[#86c910] text-black font-black text-[11px] flex items-center justify-center gap-1.5 transition-all"
                                  >
                                    <CreditCard size={13} />
                                    <span>Pay {advPct}% Advance (₹{Math.max(500, Math.round((orderTotal * advPct) / 100)).toLocaleString()})</span>
                                  </button>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => openClientPaymentModal(order, "balance")}
                                    className="flex-1 py-2 rounded-lg bg-[#76B900] hover:bg-[#86c910] text-black font-black text-[11px] flex items-center justify-center gap-1.5 transition-all"
                                  >
                                    <CreditCard size={13} />
                                    <span>Pay Remaining Balance (₹{orderBalance.toLocaleString()})</span>
                                  </button>
                                )}
                              </div>
                            )}

                            {order.paymentStatus === "fully_paid" && (
                              <div className="text-[11px] font-bold text-emerald-500 flex items-center gap-1">
                                <CheckCircle size={12} />
                                <span>100% Paid & Protected in Escrow</span>
                              </div>
                            )}
                          </div>
                        );
                      })()}

                      {/* UNDER ADMIN REVIEW NOTICE */}
                      {isPendingLaunch && (
                        <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-xs text-amber-800 dark:text-amber-300 flex items-start gap-2.5">
                          <Clock size={16} className="shrink-0 text-amber-500 mt-0.5" />
                          <div>
                            <p className="font-bold">Studio Review in Progress</p>
                            <p className="text-[11px] text-amber-700 dark:text-amber-400 mt-0.5">
                              Our studio admin is reviewing your shoot requirements. As soon as it is approved, it will be launched live to verified creators and you will begin receiving proposals.
                            </p>
                          </div>
                        </div>
                      )}

                      {/* QUOTATIONS RECEIVED COMPARISON DECK */}
                      {isOpen && (
                        <div className="space-y-3 pt-2 border-t border-[#F1F5F9] dark:border-[#262626]">
                          {order.quotations && order.quotations.length > 0 ? (
                            <div className="space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-black dark:text-white flex items-center gap-1.5">
                                  <FileText size={13} className="text-[#76B900]" />
                                  <span>{order.quotations.length} Proposal{order.quotations.length > 1 ? 's' : ''} Received</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={() => setExpandedQuotesOrderId(expandedQuotesOrderId === order._id ? null : order._id)}
                                  className="text-xs font-bold text-[#76B900] hover:underline flex items-center gap-1"
                                >
                                  <span>{expandedQuotesOrderId === order._id ? "Hide Proposals" : "Compare Proposals"}</span>
                                  <ChevronDown size={14} className={`transform transition-transform ${expandedQuotesOrderId === order._id ? "rotate-180" : ""}`} />
                                </button>
                              </div>

                              {expandedQuotesOrderId === order._id && (
                                <div className="space-y-3 pt-2">
                                  {order.quotations.map((quote) => (
                                    <div
                                      key={quote._id}
                                      className="p-3.5 rounded-xl border border-brandBorder bg-[#F8FAFC] dark:bg-[#181513] space-y-2.5"
                                    >
                                      <div className="flex items-start justify-between gap-2">
                                        <div>
                                          <p className="text-xs font-black text-black dark:text-white flex items-center gap-1.5">
                                            <span>{quote.providerName}</span>
                                            <span className="text-[10px] px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded font-bold">★ 5.0</span>
                                          </p>
                                          <p className="text-[11px] text-[#1F2937] dark:text-[#94A3B8]">{quote.equipment || "Verified Creator"}</p>
                                        </div>
                                        <div className="text-right">
                                          <p className="text-sm font-black text-[#76B900]">₹{quote.quotedPrice.toLocaleString()}</p>
                                          <p className="text-[10px] text-[#1F2937] dark:text-[#94A3B8]">Includes 10% fee</p>
                                        </div>
                                      </div>

                                      {quote.message && (
                                        <p className="text-xs text-[#4B5563] dark:text-neutral-300 bg-white dark:bg-[#12100E] p-2 rounded border border-brandBorder/40">
                                          "{quote.message}"
                                        </p>
                                      )}

                                      {quote.deliverables && quote.deliverables.length > 0 && (
                                        <div className="flex flex-wrap gap-1">
                                          {quote.deliverables.map((d, i) => (
                                            <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-brandSurface text-brandTextMuted border border-brandBorder">
                                              ✓ {d}
                                            </span>
                                          ))}
                                        </div>
                                      )}

                                      <div className="pt-2 flex items-center justify-between border-t border-brandBorder/40">
                                        <span className="text-[11px] text-[#1F2937] dark:text-[#CBD5E1]">
                                          Delivery in {quote.estimatedDays || 2} day{quote.estimatedDays > 1 ? 's' : ''}
                                        </span>
                                        {quote.status === "accepted" ? (
                                          <span className="px-3 py-1 rounded bg-emerald-100 text-emerald-800 font-bold text-xs">
                                            ✓ Accepted
                                          </span>
                                        ) : (
                                          <button
                                            type="button"
                                            disabled={acceptingQuoteId === quote._id}
                                            onClick={() => handleAcceptQuotation(order._id, quote._id, quote.providerName, quote.quotedPrice)}
                                            className="px-3 py-1.5 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-black shadow-sm transition-all"
                                          >
                                            {acceptingQuoteId === quote._id ? "Confirming..." : "Accept & Confirm"}
                                          </button>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}
                            </div>
                          ) : (
                            <div className="p-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 text-xs text-amber-800 dark:text-amber-300 flex items-center gap-2">
                              <ShieldCheck size={14} className="shrink-0 text-[#76B900]" />
                              <span>Live on Radar. Photographers are reviewing your enquiry. Direct phone &amp; WhatsApp unlock once you accept a proposal and complete the advance payment.</span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* IF CLAIMED: SHOW PHOTOGRAPHER DETAILS (Locked until advance payment is verified) */}
                      {isClaimed && photographer && (() => {
                        const unlocked = Boolean(order.contactUnlocked && !order.contactMasked && photographer.phone);
                        const advPct = order.advancePercent ?? 30;
                        const totalVal = order.sellingPrice || order.totalPrice || order.budget || 0;
                        const advAmt = Math.round((totalVal * advPct) / 100);
                        return unlocked ? (
                          <div className="p-3.5 bg-indigo-50/60 dark:bg-indigo-950/20 rounded-xl border border-indigo-100 dark:border-indigo-900/40 space-y-2">
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                              <ShieldCheck size={12} />
                              <span>Assigned Creator Details (Unlocked)</span>
                            </div>
                            <div className="text-xs font-bold text-black dark:text-white">{photographer.name || "Photographer"}</div>
                            <div className="text-xs text-[#1F2937] dark:text-[#94A3B8]">
                              Phone: {photographer.phone} {photographer.email ? `• ${photographer.email}` : ""}
                            </div>

                            <div className="flex flex-wrap gap-2 pt-1">
                              <a
                                href={`tel:${photographer.phone}`}
                                className="px-3 py-1.5 rounded-lg bg-[#4F46E5] text-white font-bold text-xs hover:bg-[#4338CA] !no-underline flex items-center gap-1.5"
                              >
                                <Phone size={12} />
                                <span>Call Photographer</span>
                              </a>
                              <a
                                href={`https://wa.me/${photographer.phone.replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(photographer.name || "there")}%2C%20regarding%20my%20photoshoot%20booking%20on%20COREGIG!`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-3 py-1.5 rounded-lg bg-[#25D366] text-white font-bold text-xs hover:bg-[#1EBE5D] !no-underline flex items-center gap-1.5"
                              >
                                <MessageCircle size={12} />
                                <span>WhatsApp</span>
                              </a>
                            </div>
                          </div>
                        ) : (
                          <div className="p-3.5 bg-amber-50/70 dark:bg-amber-950/20 rounded-xl border border-amber-300/60 dark:border-amber-800/40 space-y-2">
                            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                              <Lock size={12} />
                              <span>Creator Assigned &bull; Contact Locked</span>
                            </div>
                            <div className="text-xs font-bold text-black dark:text-white">{photographer.name || "Verified Creator"}</div>
                            <p className="text-[11px] text-amber-800 dark:text-amber-300 leading-relaxed">
                              To protect your escrow guarantee, direct phone &amp; email unlock automatically once you pay the {advPct}% advance
                              {advAmt > 0 ? ` (₹${advAmt.toLocaleString()})` : ""}.
                            </p>
                            <button
                              type="button"
                              onClick={() => openPaymentModal(order)}
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#76B900] hover:bg-[#68A500] text-black font-extrabold text-xs cursor-pointer"
                            >
                              <CreditCard size={12} />
                              <span>Pay {advPct}% Advance to Unlock Contact</span>
                            </button>
                          </div>
                        );
                      })()}

                      <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9] dark:border-[#262626]">
                        {isPendingLaunch ? (
                          <>
                            <span className="text-[11px] text-[#334155] dark:text-[#94A3B8]">
                              Requested {new Date(order.createdAt).toLocaleDateString("en-IN")}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleCancelOrder(order._id)}
                              className="px-3 py-1 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold"
                            >
                              Cancel Request
                            </button>
                          </>
                        ) : isOpen ? (
                          <>
                            <OrderCountdown expiresAt={order.expiresAt} />
                            <button
                              type="button"
                              onClick={() => handleCancelOrder(order._id)}
                              className="px-3 py-1 rounded border border-rose-200 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-xs font-bold"
                            >
                              Cancel Order
                            </button>
                          </>
                        ) : isClaimed ? (() => {
                          const clTotal = order.sellingPrice || order.totalPrice || order.budget || 0;
                          const clPaid = order.advancePaid || 0;
                          const clDue = Math.max(0, clTotal - clPaid);
                          const clFullyPaid = order.paymentStatus === "fully_paid" || (clTotal > 0 && clDue <= 0);
                          return (
                            <div className="w-full flex flex-wrap items-center justify-end gap-2">
                              {clFullyPaid ? (
                                <button
                                  type="button"
                                  onClick={() => handleCompleteOrder(order._id)}
                                  className="px-3 py-1.5 rounded bg-[#76B900] hover:bg-[#68A500] text-black font-extrabold text-xs cursor-pointer"
                                >
                                  Mark Shoot Completed
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => openPaymentModal(order)}
                                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/35 hover:bg-amber-500/25 text-amber-500 font-bold text-[11px] cursor-pointer"
                                >
                                  <Lock size={12} />
                                  <span>Pay ₹{clDue.toLocaleString()} to Complete Shoot</span>
                                </button>
                              )}
                            </div>
                          );
                        })() : (
                          <div className="text-[11px] text-[#334155] dark:text-[#94A3B8]">
                            Order created on {new Date(order.createdAt).toLocaleDateString("en-IN")}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </main>
        )}

        {/* ========================================================================= */}
        {/* VIEW 5: PAYOUTS & COMMISSION (activeMenu === "earnings") */}
        {/* ========================================================================= */}
        {activeMenu === "earnings" && (
          <main className="p-6 md:p-8 space-y-6 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">Creator Earnings & Settlements</h1>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Milestone payouts settled directly to your saved UPI or Bank account upon order completion.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-[#76B900] bg-[#76B900]/15 px-3 py-1.5 rounded-lg border border-[#76B900]/30">
                <ShieldCheck size={16} />
                <span>Escrow Payment Protection Active</span>
              </div>
            </div>

            {/* 4 Financial Metric Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Available Balance</span>
                <div className="text-2xl font-black text-[#76B900] mt-2">₹{totalUserEarnings.toLocaleString()}</div>
                <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] mt-0.5">Ready for instant UPI transfer</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Pending in Escrow</span>
                <div className="text-2xl font-black text-indigo-600 dark:text-indigo-400 mt-2">₹{pendingEscrowPayout.toLocaleString()}</div>
                <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] mt-0.5">{activeClaimed.length} active shoots in progress</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Ready for Settlement</span>
                <div className="text-2xl font-black text-black dark:text-white mt-2">
                  ₹{myClaimedOrders.filter(o => o.status === "completed" && o.creatorPayoutStatus !== "paid").reduce((s, o) => s + (o.creatorCost || o.freelancerPayout || 0), 0).toLocaleString()}
                </div>
                <div className="text-[11px] text-[#334155] dark:text-[#94A3B8] mt-0.5">Released once client balance is 100% paid</div>
              </div>

              <div className="p-5 bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] shadow-sm">
                <span className="text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">Completed Shoots</span>
                <div className="text-2xl font-black text-black dark:text-white mt-2">{completedClaimed.length}</div>
                <div className="text-[11px] text-[#76B900] font-bold mt-0.5">Managed escrow protection</div>
              </div>
            </div>

            {/* Managed Escrow & Payout Flow Banner */}
            <div className="p-6 bg-[#F8FAFC] dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] space-y-4">
              <h3 className="text-sm font-bold text-black dark:text-white">How COREGIG Escrow & Creator Payouts Work</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-white dark:bg-[#181513] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                  <div className="font-extrabold text-[#76B900] mb-1">1. Client Pays Advance to Escrow</div>
                  <p className="text-[#1F2937] dark:text-[#94A3B8]">
                    Once Admin selects your quotation, the client pays a booking advance into COREGIG Escrow to lock your shoot date.
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-[#181513] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                  <div className="font-extrabold text-[#76B900] mb-1">2. Shoot Delivered & Balance Paid</div>
                  <p className="text-[#1F2937] dark:text-[#94A3B8]">
                    After shoot completion, the client clears the remaining balance to COREGIG before final deliverables unlock.
                  </p>
                </div>
                <div className="p-4 bg-white dark:bg-[#181513] rounded-xl border border-[#E2E8F0] dark:border-[#262626]">
                  <div className="font-extrabold text-[#76B900] mb-1">3. Direct Payout to Your UPI / Bank</div>
                  <p className="text-[#1F2937] dark:text-[#94A3B8]">
                    Admin settles 100% of your agreed quotation directly to your saved UPI ID or Bank account and records the UTR here.
                  </p>
                </div>
              </div>
            </div>

            {/* Creator Payout Account Setup (Where COREGIG sends your payouts) */}
            <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm space-y-4">
              <div>
                <h3 className="text-base font-black text-black dark:text-white">Your Payout Account (UPI / Bank)</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">
                  Save your UPI ID or Bank details so COREGIG Admin can settle your payout as soon as an order is marked completed.
                </p>
              </div>
              <form onSubmit={handleSavePayoutDetails} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-bold text-black dark:text-white mb-1">UPI ID (VPA)</label>
                  <input
                    type="text"
                    placeholder="e.g. creator@okaxis"
                    value={payoutProfile.upiId}
                    onChange={(e) => setPayoutProfile({ ...payoutProfile, upiId: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-black dark:text-white mb-1">Account Holder Name</label>
                  <input
                    type="text"
                    placeholder="Full Name"
                    value={payoutProfile.accountHolderName}
                    onChange={(e) => setPayoutProfile({ ...payoutProfile, accountHolderName: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-black dark:text-white mb-1">Bank Account Number</label>
                  <input
                    type="text"
                    placeholder="Optional if UPI provided"
                    value={payoutProfile.accountNumber}
                    onChange={(e) => setPayoutProfile({ ...payoutProfile, accountNumber: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900]"
                  />
                </div>
                <div className="flex flex-col justify-between">
                  <div>
                    <label className="block text-xs font-bold text-black dark:text-white mb-1">IFSC Code</label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="e.g. HDFC0001234"
                        value={payoutProfile.ifscCode}
                        onChange={(e) => setPayoutProfile({ ...payoutProfile, ifscCode: e.target.value.toUpperCase() })}
                        className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900]"
                      />
                      <button
                        type="submit"
                        disabled={savingPayoutProfile}
                        className="px-4 h-10 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black shrink-0"
                      >
                        {savingPayoutProfile ? "Saving..." : "Save"}
                      </button>
                    </div>
                  </div>
                </div>
              </form>
            </div>

            {/* Per-Order Payout & Settlement Ledger */}
            <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-black dark:text-white">Assignment Payout & Settlement Ledger</h3>
              {myClaimedOrders.length === 0 ? (
                <div className="p-6 text-center text-xs text-[#334155] dark:text-[#94A3B8] border border-dashed border-[#CBD5E1] dark:border-[#333] rounded-xl">
                  No assigned orders yet. Submit quotations on live opportunities to track your payouts here.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="text-[#334155] dark:text-[#94A3B8] uppercase text-[10px] border-b border-[#F1F5F9] dark:border-[#262626]">
                      <tr>
                        <th className="py-2.5">Date</th>
                        <th className="py-2.5">Assignment</th>
                        <th className="py-2.5">Client Escrow</th>
                        <th className="py-2.5 text-right">Your Payout</th>
                        <th className="py-2.5 text-right">Settlement Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#262626]">
                      {myClaimedOrders.map((ord) => {
                        const net = ord.creatorCost || ord.freelancerPayout || 0;
                        const isPaid = ord.creatorPayoutStatus === "paid";
                        const isEligible = ord.creatorPayoutStatus === "eligible";
                        const isCompleted = ord.status === "completed";

                        return (
                          <tr key={ord._id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#1A1614]">
                            <td className="py-3 text-[#1F2937] dark:text-[#94A3B8]">
                              {ord.eventDate ? new Date(ord.eventDate).toLocaleDateString("en-IN") : "Recent"}
                            </td>
                            <td className="py-3 font-bold text-black dark:text-white">{ord.title || ord.eventType}</td>
                            <td className="py-3">
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                ord.paymentStatus === "fully_paid"
                                  ? "bg-emerald-500/15 text-emerald-500"
                                  : ord.paymentStatus === "advance_paid"
                                    ? "bg-[#76B900]/15 text-[#76B900]"
                                    : "bg-amber-500/15 text-amber-500"
                              }`}>
                                {ord.paymentStatus === "fully_paid" ? "100% Paid" : ord.paymentStatus === "advance_paid" ? "Advance Paid" : "Unpaid"}
                              </span>
                            </td>
                            <td className="py-3 text-right font-black text-[#76B900]">₹{net.toLocaleString()}</td>
                            <td className="py-3 text-right">
                              {isPaid ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 text-[10px] font-bold">
                                  Paid {ord.creatorPayoutRef ? `• ${ord.creatorPayoutRef}` : ""}
                                </span>
                              ) : isEligible ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-[#76B900]/15 text-[#76B900] text-[10px] font-bold">
                                  Ready for Payout
                                </span>
                              ) : isCompleted ? (
                                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 text-amber-500 text-[10px] font-bold">
                                  Awaiting Client Balance
                                </span>
                              ) : (
                                <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-400 text-[10px] font-bold">
                                  In Progress (Escrow)
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>
        )}

        {/* ========================================================================= */}
        {/* VIEW 6: CLIENT INVOICES & ESCROW RECEIPTS (activeMenu === "invoices") */}
        {/* ========================================================================= */}
        {activeMenu === "invoices" && (
          <main className="p-6 md:p-8 space-y-6 flex-1 bg-[#F8F9FD] dark:bg-[#0C0A09]">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black text-black dark:text-white tracking-tight">Invoices & Escrow Protection</h1>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  Itemized invoices and safe escrow payment tracking for your photoshoot bookings.
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold text-[#76B900] bg-[#76B900]/15 px-3 py-1.5 rounded-lg border border-[#76B900]/30">
                <ShieldCheck size={16} />
                <span>100% Escrow Protected</span>
              </div>
            </div>

            {/* Invoices List */}
            <div className="bg-white dark:bg-[#12100E] rounded-2xl border border-[#E2E8F0] dark:border-[#262626] p-6 shadow-sm space-y-4">
              <h3 className="text-sm font-bold text-black dark:text-white">Photoshoot Payment Records</h3>
              {myClientOrders.length === 0 ? (
                <div className="p-8 text-center text-xs text-[#334155] dark:text-[#94A3B8] border border-dashed border-[#CBD5E1] dark:border-[#333] rounded-xl">
                  No billing history yet. When you post or complete a shoot, itemized invoices will be stored here.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left">
                    <thead className="text-[#334155] dark:text-[#94A3B8] uppercase text-[10px] border-b border-[#F1F5F9] dark:border-[#262626]">
                      <tr>
                        <th className="py-2.5">Date</th>
                        <th className="py-2.5">Shoot Title</th>
                        <th className="py-2.5">Venue</th>
                        <th className="py-2.5 text-right">Total Price</th>
                        <th className="py-2.5 text-right">Paid / Due</th>
                        <th className="py-2.5 text-right">Escrow Status</th>
                        <th className="py-2.5 text-right">Receipt</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#F1F5F9] dark:divide-[#262626]">
                      {myClientOrders.map((ord) => {
                        const total = ord.sellingPrice || ord.totalPrice || ord.budget || 0;
                        const paid = ord.advancePaid || 0;
                        const due = Math.max(0, total - paid);
                        return (
                        <tr key={ord._id} className="hover:bg-[#F8FAFC] dark:hover:bg-[#1A1614]">
                          <td className="py-3 text-[#1F2937] dark:text-[#94A3B8]">
                            {ord.createdAt ? new Date(ord.createdAt).toLocaleDateString("en-IN") : "Recent"}
                          </td>
                          <td className="py-3 font-bold text-black dark:text-white">{ord.title || ord.eventType}</td>
                          <td className="py-3 text-[#1F2937] dark:text-[#94A3B8]">{ord.eventLocation}</td>
                          <td className="py-3 text-right font-bold text-black dark:text-white">
                            ₹{total.toLocaleString()}
                          </td>
                          <td className="py-3 text-right">
                            <span className="font-bold text-[#76B900]">₹{paid.toLocaleString()}</span>
                            <span className="text-[#334155] dark:text-[#94A3B8]"> / ₹{due.toLocaleString()}</span>
                          </td>
                          <td className="py-3 text-right">
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              ord.status === "completed"
                                ? "bg-emerald-500/15 text-emerald-500"
                                : ord.paymentStatus === "fully_paid" || ord.paymentStatus === "advance_paid"
                                ? "bg-[#76B900]/15 text-[#76B900]"
                                : "bg-amber-500/15 text-amber-500"
                            }`}>
                              {ord.status === "completed" ? "Released" : ord.paymentStatus === "fully_paid" ? "100% Escrow" : ord.paymentStatus === "advance_paid" ? "Advance Escrow" : "Unpaid"}
                            </span>
                          </td>
                          <td className="py-3 text-right">
                            <button
                              type="button"
                              onClick={() => setReceiptModalOrder(ord)}
                              className="text-xs font-bold text-[#76B900] hover:underline flex items-center gap-1 justify-end ml-auto"
                            >
                              <FileText size={12} />
                              <span>View Receipt</span>
                            </button>
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>
        )}

      </div>

      {/* ========================================================================= */}
      {/* POST NEW ORDER MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {showPostModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 bg-black/75 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowPostModal(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#171311] rounded-2xl md:rounded-3xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-2xl flex flex-col overflow-hidden my-auto"
            >
              {/* Pinned Sticky Header */}
              {(() => {
                const cat = (selectedCatalogService?.category || "").toLowerCase();
                let catIcon = <Camera size={20} />;
                let catBadge = "Photography Shoot";
                let titlePlaceholder = "e.g. Sunset Pre-Wedding Photoshoot in Lonavala";
                let dateLabel = "Event / Shoot Date";
                let locationLabel = "Location / Venue";
                let locationPlaceholder = "e.g. Lonavala or Thane";

                if (cat === "videography") {
                  catIcon = <Video size={20} />;
                  catBadge = "Cinema & Video Production";
                  titlePlaceholder = "e.g. 4K Cinematic Wedding Highlights & Teaser";
                  dateLabel = "Shoot / Event Date";
                  locationLabel = "Production Venue / Location";
                } else if (cat === "digital") {
                  catIcon = <Globe size={20} />;
                  catBadge = "Digital & Web Development";
                  titlePlaceholder = "e.g. Custom E-Commerce Web App & Portal";
                  dateLabel = "Target Launch Date";
                  locationLabel = "Target Market / Location";
                  locationPlaceholder = "e.g. Mumbai, Pune or Remote / Online";
                } else if (cat === "printing" || cat === "design") {
                  catIcon = <Palette size={20} />;
                  catBadge = "Branding, Design & Print";
                  titlePlaceholder = "e.g. Luxury Brand Identity & Wedding Invitation Suite";
                  dateLabel = "Target Completion Date";
                  locationLabel = "Delivery / Client City";
                  locationPlaceholder = "e.g. Thane, Mumbai or Digital Delivery";
                }

                return (
                  <>
                    <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9] dark:border-[#262626] bg-white dark:bg-[#171311] shrink-0">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#76B900]/15 border border-[#76B900]/30 text-[#76B900] flex items-center justify-center font-bold shrink-0">
                          {catIcon}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded">
                              {catBadge}
                            </span>
                          </div>
                          <h3 className="text-base font-black text-[#1E1B4B] dark:text-white leading-tight mt-0.5">
                            Book Creative Service
                          </h3>
                          <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">
                            Submit your project requirements. CoreGig Studio will coordinate professional execution.
                          </p>
                        </div>
                      </div>

                      {/* Close Button */}
                      <button
                        type="button"
                        onClick={() => setShowPostModal(false)}
                        className="h-8 w-8 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#221B17] flex items-center justify-center text-[#1F2937] dark:text-neutral-400 transition-colors"
                        title="Close"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    {/* Form Container */}
                    <form onSubmit={handlePostOrderSubmit} className="flex flex-col flex-1 overflow-hidden min-h-0">
                      {/* Scrollable Form Body */}
                      <div className="px-6 py-4 overflow-y-auto flex-1 min-h-0">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-0">
                          {/* Left Column: Project Details & Requirements */}
                          <div className="space-y-3.5 md:pr-6 md:border-r border-[#E2E8F0] dark:border-[#382C24]">
                            <div>
                              <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                                Project / Shoot Title <span className="text-red-500">*</span>
                              </label>
                              <input
                                type="text"
                                placeholder={titlePlaceholder}
                                className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                                value={postFormData.title}
                                onChange={(e) => setPostFormData({ ...postFormData, title: e.target.value })}
                                required
                              />
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                                  Category & Service Type
                                </label>
                                <select
                                  className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-semibold text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                                  value={postFormData.eventType}
                                  onChange={(e) => handleServiceChange(e.target.value)}
                                >
                                  {catalogServices.length > 0 ? (
                                    <>
                                      <optgroup label="📷 Photography Shoots">
                                        {catalogServices
                                          .filter((s) => s.category === "photography")
                                          .map((s) => (
                                            <option key={s._id} value={s.name}>
                                              {s.name} (₹{s.price.toLocaleString()} std)
                                            </option>
                                          ))}
                                      </optgroup>
                                      <optgroup label="🎬 Video, Cinema & Reels">
                                        {catalogServices
                                          .filter((s) => s.category === "videography")
                                          .map((s) => (
                                            <option key={s._id} value={s.name}>
                                              {s.name} (₹{s.price.toLocaleString()} std)
                                            </option>
                                          ))}
                                      </optgroup>
                                      <optgroup label="🎨 Digital & Creative Services">
                                        {catalogServices
                                          .filter((s) => s.category === "digital" || s.category === "printing")
                                          .map((s) => (
                                            <option key={s._id} value={s.name}>
                                              {s.name} (₹{s.price.toLocaleString()} std)
                                            </option>
                                          ))}
                                      </optgroup>
                                    </>
                                  ) : (
                                    <optgroup label="📷 Standard Packages">
                                      <option value="Pre-Wedding Shoot (Thane / Mumbai / Lonavala)">Pre-Wedding Shoot (₹25,000 std)</option>
                                      <option value="Full Wedding Ceremony (Varmala, Pheras & Reception)">Full Wedding Ceremony (₹50,000 std)</option>
                                      <option value="Instagram Reel Shoot & Creative Direction">Instagram Reel Shoot (₹8,000 std)</option>
                                      <option value="4K Drone & Cinematic Wedding Highlights">4K Drone Teaser (₹20,000 std)</option>
                                    </optgroup>
                                  )}
                                </select>
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                                  Duration / Scope
                                </label>
                                <select
                                  className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                                  value={postFormData.eventDuration}
                                  onChange={(e) => handleDurationChange(e.target.value)}
                                >
                                  <option value="Half Day">Half Day (4-5 hrs)</option>
                                  <option value="Full Day">Full Day (8-10 hrs)</option>
                                  <option value="2 Days">2 Days Coverage</option>
                                  <option value="3 Days">3 Days Grand</option>
                                  <option value="Custom">Custom Scope</option>
                                </select>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                                  {dateLabel} <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="date"
                                  className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                                  value={postFormData.eventDate}
                                  onChange={(e) => setPostFormData({ ...postFormData, eventDate: e.target.value })}
                                  required
                                />
                              </div>

                              <div>
                                <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                                  {locationLabel} <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="text"
                                  placeholder={locationPlaceholder}
                                  className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900]"
                                  value={postFormData.eventLocation}
                                  onChange={(e) => setPostFormData({ ...postFormData, eventLocation: e.target.value })}
                                  required
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                                Requirements & Scope Notes
                              </label>
                              <textarea
                                rows={3}
                                placeholder="Specify candid photography style, drone requirements, outfit changes, props, design deliverables..."
                                className="w-full p-2.5 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-[#1E1B4B] dark:text-white outline-none focus:border-[#76B900] resize-none"
                                value={postFormData.message}
                                onChange={(e) => setPostFormData({ ...postFormData, message: e.target.value })}
                              />
                            </div>
                          </div>

                          {/* Right Column: Fixed Package Price, Payment Milestones & Studio Assurance */}
                          <div className="space-y-3.5 md:pl-6">
                            {(() => {
                              const isCustomScope = postFormData.eventDuration === "Custom" || !selectedCatalogService;
                              const baseCatalogPrice = Number(selectedCatalogService?.price || 0);
                              const activePrice = isCustomScope
                                ? Number(postFormData.budget) || 0
                                : calculatePackagePrice(selectedCatalogService, postFormData.eventDuration);
                              const isMultiDayScaled = !isCustomScope && activePrice > baseCatalogPrice;
                              const estAdvance = Math.round(activePrice * 0.3);
                              const estBalance = Math.max(0, activePrice - estAdvance);

                              return (
                                <>
                                  <div>
                                    <div className="flex items-center justify-between mb-1">
                                      <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white">
                                        {isCustomScope ? "Target Budget (₹ INR)" : "Package Price (₹ INR)"} <span className="text-red-500">*</span>
                                      </label>
                                      {selectedCatalogService && (
                                        <span className="text-[10px] font-black text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded border border-[#76B900]/25 flex items-center gap-1">
                                          {isCustomScope ? <Tag size={10} /> : <Lock size={10} />}
                                          <span>
                                            {isCustomScope
                                              ? `Min: ₹${(selectedCatalogService.minPrice || 0).toLocaleString()}`
                                              : isMultiDayScaled
                                                ? `Fixed • ${postFormData.eventDuration}`
                                                : "Fixed Studio Rate"}
                                          </span>
                                        </span>
                                      )}
                                    </div>

                                    <div className="relative">
                                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]">
                                        ₹
                                      </span>
                                      <input
                                        type="number"
                                        min="500"
                                        step="500"
                                        placeholder="15000"
                                        disabled={!isCustomScope}
                                        readOnly={!isCustomScope}
                                        className={`w-full h-10 pl-7 pr-9 rounded-xl border text-xs font-bold outline-none transition-colors ${
                                          !isCustomScope
                                            ? "bg-[#F1F5F9] dark:bg-[#161311] border-[#CBD5E1] dark:border-[#2D2825] text-[#1E1B4B] dark:text-white cursor-not-allowed opacity-90"
                                            : isUnderBudget
                                              ? "bg-white dark:bg-[#1F1A17] border-amber-500 focus:border-amber-500 text-amber-600 dark:text-amber-400"
                                              : "bg-white dark:bg-[#1F1A17] border-[#CBD5E1] dark:border-[#382C24] text-[#1E1B4B] dark:text-white focus:border-[#76B900]"
                                        }`}
                                        value={isCustomScope ? postFormData.budget : activePrice}
                                        onChange={(e) => {
                                          if (isCustomScope) {
                                            setPostFormData({ ...postFormData, budget: e.target.value });
                                          }
                                        }}
                                        required
                                      />
                                      {!isCustomScope && (
                                        <Lock
                                          size={13}
                                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#334155] dark:text-[#94A3B8]"
                                        />
                                      )}
                                    </div>

                                    {!isCustomScope && (
                                      <p className="mt-1 text-[11px] text-[#334155] dark:text-[#94A3B8]">
                                        {isMultiDayScaled ? (
                                          <>
                                            Includes multi-day coverage scaling ({postFormData.eventDuration}) from base ₹{baseCatalogPrice.toLocaleString()}. Select{" "}
                                            <strong className="text-[#1E1B4B] dark:text-white">Custom Scope</strong> for bespoke budgets.
                                          </>
                                        ) : (
                                          <>
                                            Standard price is auto-set from the Studio Master. Select{" "}
                                            <strong className="text-[#1E1B4B] dark:text-white">Custom Scope</strong> under Duration for custom budgets.
                                          </>
                                        )}
                                      </p>
                                    )}

                                    {/* Under-Budget Warning Guardrail (Custom Scope) */}
                                    {isCustomScope && isUnderBudget && selectedCatalogService && (
                                      <div className="mt-1.5 p-2 bg-amber-500/10 border border-amber-500/30 rounded-lg text-[11px] text-amber-600 dark:text-amber-400 font-medium flex items-center gap-1.5 leading-snug">
                                        <AlertCircle size={13} className="shrink-0 text-amber-500" />
                                        <span>
                                          Minimum standard price is ₹{(selectedCatalogService.minPrice || 0).toLocaleString()} to cover verified creator rates and gear.
                                        </span>
                                      </div>
                                    )}
                                  </div>

                                  {/* Payment Milestone Preview */}
                                  <div className="p-3 bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#2D2825] rounded-xl space-y-2 text-xs">
                                    <div className="flex justify-between items-center text-[#1F2937] dark:text-[#94A3B8]">
                                      <span>Selected Service:</span>
                                      <span className="font-bold text-[#1E1B4B] dark:text-white truncate max-w-[190px]">
                                        {postFormData.eventType}
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center text-[#1F2937] dark:text-[#94A3B8]">
                                      <span>Booking Advance (30% on Approval):</span>
                                      <span className="font-bold text-[#76B900]">
                                        ₹{estAdvance.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center text-[#1F2937] dark:text-[#94A3B8]">
                                      <span>Balance Due on Delivery (70%):</span>
                                      <span className="font-semibold text-[#1E1B4B] dark:text-white">
                                        ₹{estBalance.toLocaleString()}
                                      </span>
                                    </div>
                                    <div className="flex justify-between items-center font-bold text-[#76B900] border-t border-[#E2E8F0] dark:border-[#262626] pt-1.5">
                                      <span>Total Package Price:</span>
                                      <span className="text-sm">₹{activePrice.toLocaleString()}</span>
                                    </div>
                                  </div>
                                </>
                              );
                            })()}

                            {/* CoreGig Managed Studio Guarantee Card */}
                            <div className="p-3.5 bg-[#76B900]/5 dark:bg-[#76B900]/10 border border-[#76B900]/25 rounded-xl space-y-2 text-xs">
                              <div className="flex items-center gap-2 font-bold text-[#76B900]">
                                <ShieldCheck size={16} />
                                <span>CoreGig Managed Studio Guarantee</span>
                              </div>
                              <ul className="space-y-1.5 text-[11px] text-[#1F2937] dark:text-[#94A3B8]">
                                <li className="flex items-start gap-1.5">
                                  <CheckCircle size={13} className="text-[#76B900] shrink-0 mt-0.5" />
                                  <span><strong className="text-[#1E1B4B] dark:text-white">Quality Supervision:</strong> Dedicated studio review and project management.</span>
                                </li>
                                <li className="flex items-start gap-1.5">
                                  <CheckCircle size={13} className="text-[#76B900] shrink-0 mt-0.5" />
                                  <span><strong className="text-[#1E1B4B] dark:text-white">Verified Talent:</strong> Handpicked creators with certified 4K cinema cameras & gear.</span>
                                </li>
                                <li className="flex items-start gap-1.5">
                                  <CheckCircle size={13} className="text-[#76B900] shrink-0 mt-0.5" />
                                  <span><strong className="text-[#1E1B4B] dark:text-white">100% Escrow Protection:</strong> Payment held securely until final delivery approval.</span>
                                </li>
                                <li className="flex items-start gap-1.5">
                                  <CheckCircle size={13} className="text-[#76B900] shrink-0 mt-0.5" />
                                  <span><strong className="text-[#1E1B4B] dark:text-white">Zero Hidden Charges:</strong> All-inclusive quotation with no platform deductions.</span>
                                </li>
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Always-Visible Pinned Sticky Footer */}
                      <div className="px-6 py-3.5 border-t border-[#F1F5F9] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#14100E] shrink-0 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => setShowPostModal(false)}
                          className="px-5 h-11 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] text-xs font-semibold text-[#1F2937] dark:text-[#94A3B8] hover:bg-white dark:hover:bg-[#221B17] transition-colors"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          disabled={postingOrder || isUnderBudget}
                          className="flex-1 h-11 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black shadow-md shadow-[#76B900]/20 disabled:opacity-50 transition-all active:scale-95 flex items-center justify-center gap-2"
                        >
                          {postingOrder ? (
                            <>
                              <RefreshCw size={14} className="animate-spin" />
                              <span>Submitting Booking...</span>
                            </>
                          ) : isUnderBudget && selectedCatalogService ? (
                            <>
                              <AlertCircle size={14} />
                              <span>Min Budget Required: ₹{(selectedCatalogService.minPrice || 0).toLocaleString()}</span>
                            </>
                          ) : (
                            <>
                              <Sparkles size={14} />
                              <span>Confirm & Submit Booking Order</span>
                            </>
                          )}
                        </button>
                      </div>
                    </form>
                  </>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* CLAIM CONFIRMATION MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedOrderToClaim && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] p-6 space-y-5 shadow-2xl"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-black bg-[#76B900] px-2 py-0.5 rounded-full">
                  Confirm Gig Claim
                </span>
                <h3 className="text-base font-black text-[#1E1B4B] dark:text-white mt-2">{selectedOrderToClaim.title}</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  {selectedOrderToClaim.eventLocation} • {new Date(selectedOrderToClaim.eventDate).toLocaleDateString("en-IN")}
                </p>
              </div>

              {(() => {
                const claimBudget = selectedOrderToClaim.totalPrice || selectedOrderToClaim.budget || 0;
                const claimFee = selectedOrderToClaim.platformFee ?? Math.round(claimBudget * 0.10);
                const claimPayout = selectedOrderToClaim.freelancerPayout ?? Math.max(0, claimBudget - claimFee);
                return (
                  <div className="p-4 bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#262626] rounded-xl text-xs space-y-1.5">
                    <div className="flex justify-between text-[#1F2937] dark:text-[#94A3B8]">
                      <span>Total Order Budget:</span>
                      <span className="font-semibold text-[#1E1B4B] dark:text-white">
                        ₹{claimBudget.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#334155] dark:text-[#94A3B8]">
                      <span>Platform Fee (10%):</span>
                      <span>-₹{claimFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#E2E8F0] dark:border-[#262626] pt-1.5 font-bold text-sm text-[#76B900]">
                      <span>Your Net Earnings:</span>
                      <span>₹{claimPayout.toLocaleString()}</span>
                    </div>
                  </div>
                );
              })()}

              <div className="p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/50 rounded-xl text-xs text-amber-800 dark:text-amber-300">
                <span className="font-bold">Photographer Commitment: </span>
                By claiming, you agree to attend this shoot with professional gear and reach out to the client promptly.
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrderToClaim(null)}
                  disabled={claiming}
                  className="flex-1 h-11 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] text-xs font-semibold text-[#1F2937] dark:text-[#94A3B8] hover:bg-[#F8FAFC] dark:hover:bg-[#221B17]"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleConfirmClaim}
                  disabled={claiming}
                  className="flex-1 h-11 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-extrabold shadow-sm disabled:opacity-50"
                >
                  {claiming ? "Claiming..." : "Claim & Unlock Client"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ========================================================================= */}
      {/* UNLOCKED CLIENT CONTACT SUCCESS MODAL */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {claimedOrderDetails && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] p-6 space-y-4 shadow-2xl text-center"
            >
              <div className="h-12 w-12 rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-[#76B900] flex items-center justify-center mx-auto">
                <CheckCircle size={24} />
              </div>

              <div>
                <h3 className="text-lg font-black text-[#1E1B4B] dark:text-white">Order Claimed Successfully!</h3>
                <p className="text-xs text-[#1F2937] dark:text-[#94A3B8] mt-0.5">
                  You are now assigned to this shoot. Contact the client right now:
                </p>
              </div>

              <div className="p-4 bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#262626] rounded-xl text-left text-xs space-y-1">
                <div className="font-bold text-[#1E1B4B] dark:text-white">
                  Client: {claimedOrderDetails.customerName || claimedOrderDetails.client?.name || "Client"}
                </div>
                <div className="text-[#1F2937] dark:text-[#94A3B8]">
                  Phone: {claimedOrderDetails.customerPhone || claimedOrderDetails.client?.phone || "N/A"}
                </div>
                <div className="text-[#1F2937] dark:text-[#94A3B8]">
                  Email: {claimedOrderDetails.customerEmail || claimedOrderDetails.client?.email || "N/A"}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                {(claimedOrderDetails.customerPhone || claimedOrderDetails.client?.phone) && (
                  <>
                    <a
                      href={`tel:${claimedOrderDetails.customerPhone || claimedOrderDetails.client?.phone}`}
                      className="flex-1 h-10 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-bold flex items-center justify-center gap-1.5 !no-underline"
                    >
                      <Phone size={13} />
                      <span>Call Client</span>
                    </a>
                    <a
                      href={`https://wa.me/${(claimedOrderDetails.customerPhone || claimedOrderDetails.client?.phone || "").replace(/\D/g, "")}?text=Hi%20${encodeURIComponent(claimedOrderDetails.customerName || "there")}%2C%20I%20claimed%20your%20photoshoot%20booking%20on%20COREGIG!`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 h-10 rounded-xl bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold flex items-center justify-center gap-1.5 !no-underline"
                    >
                      <MessageCircle size={13} />
                      <span>WhatsApp</span>
                    </a>
                  </>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  setClaimedOrderDetails(null);
                  setActiveMenu("my-gigs");
                }}
                className="w-full text-xs text-[#334155] dark:text-[#94A3B8] hover:text-[#1E293B] dark:hover:text-white pt-2"
              >
                Go to My Claimed Gigs
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      {/* ========================================================================= */}
      {/* SUBMIT QUOTATION MODAL FOR PROVIDERS / CREATORS */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {selectedOrderToQuote && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] p-6 sm:p-8 space-y-5 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F9] dark:border-[#262626]">
                <div>
                  <h3 className="text-lg font-black text-[#1E1B4B] dark:text-white">Submit Custom Quotation</h3>
                  <p className="text-xs text-[#1F2937] dark:text-[#94A3B8]">
                    For: <span className="font-bold text-black dark:text-white">{selectedOrderToQuote.title}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedOrderToQuote(null)}
                  className="h-8 w-8 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#221B17] flex items-center justify-center text-[#1F2937] dark:text-[#CBD5E1]"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleSubmitQuotation} className="space-y-4">
                <div className="p-3 bg-[#F8FAFC] dark:bg-[#12100E] border border-brandBorder rounded-xl flex justify-between text-xs">
                  <span className="text-[#1F2937] dark:text-[#94A3B8]">Client Target Budget:</span>
                  <span className="font-bold text-black dark:text-white">
                    ₹{(selectedOrderToQuote.totalPrice || selectedOrderToQuote.budget || 0).toLocaleString()}
                  </span>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                    Your Quoted Price (₹ INR)
                  </label>
                  <input
                    type="number"
                    min="500"
                    step="500"
                    placeholder="Enter your bid amount"
                    value={quoteFormData.quotedPrice}
                    onChange={(e) => setQuoteFormData({ ...quoteFormData, quotedPrice: e.target.value })}
                    className="w-full h-11 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-sm font-black text-black dark:text-white outline-none focus:border-[#76B900]"
                    required
                  />

                  {Number(quoteFormData.quotedPrice) > 0 && (
                    <div className="mt-2 p-3 bg-brandSurfaceSoft/40 border border-brandBorder rounded-xl text-xs space-y-1">
                      <div className="flex justify-between text-[#1F2937] dark:text-[#CBD5E1]">
                        <span>Client Pays:</span>
                        <span className="font-bold text-black dark:text-white">₹{Number(quoteFormData.quotedPrice).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[#334155] dark:text-[#94A3B8] text-[11px]">
                        <span>COREGIG Facilitation (10%):</span>
                        <span>-₹{Math.round(Number(quoteFormData.quotedPrice) * 0.10).toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between font-bold border-t border-brandBorder/60 pt-1 text-[#76B900]">
                        <span>Your Take-Home Net Payout (90%):</span>
                        <span className="text-sm font-black">
                          ₹{Math.max(0, Number(quoteFormData.quotedPrice) - Math.round(Number(quoteFormData.quotedPrice) * 0.10)).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                    Deliverables & Scope
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 50 Retouched photos, 3 Cinematic reels, Raw footage"
                    value={quoteFormData.deliverables}
                    onChange={(e) => setQuoteFormData({ ...quoteFormData, deliverables: e.target.value })}
                    className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900]"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                      Gear / Equipment
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Sony FX3 + Drone"
                      value={quoteFormData.equipment}
                      onChange={(e) => setQuoteFormData({ ...quoteFormData, equipment: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                      Turnaround (Days)
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="30"
                      value={quoteFormData.estimatedDays}
                      onChange={(e) => setQuoteFormData({ ...quoteFormData, estimatedDays: e.target.value })}
                      className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-bold text-black dark:text-white outline-none focus:border-[#76B900]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1E1B4B] dark:text-white mb-1">
                    Cover Pitch / Note to Client
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell the client why your style is the best match for this shoot..."
                    value={quoteFormData.message}
                    onChange={(e) => setQuoteFormData({ ...quoteFormData, message: e.target.value })}
                    className="w-full p-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs text-black dark:text-white outline-none focus:border-[#76B900] resize-none"
                  />
                </div>

                <div className="pt-2 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedOrderToQuote(null)}
                    className="flex-1 h-11 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] text-xs font-semibold text-[#1F2937] dark:text-[#CBD5E1] hover:bg-[#F8FAFC]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submittingQuote}
                    className="flex-1 h-11 rounded bg-[#76B900] hover:bg-[#68A500] text-black text-xs font-black shadow-sm disabled:opacity-50"
                  >
                    {submittingQuote ? "Submitting..." : "Send Proposal"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ========================================================================= */}
      {/* CUSTOMER PAYMENT MODAL (ADVANCE / BALANCE - UPI & RAZORPAY-READY) */}
      {/* ========================================================================= */}
      <AnimatePresence>
        {paymentModalOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              className="w-full max-w-md bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-2xl p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded">
                    100% Escrow Protected
                  </span>
                  <h3 className="text-base font-black text-black dark:text-white mt-1">
                    {paymentForm.type === "advance" ? "Pay Booking Advance" : paymentForm.type === "balance" ? "Pay Remaining Balance" : "Complete Order Payment"}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setPaymentModalOrder(null)}
                  className="h-8 w-8 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#221B17] flex items-center justify-center text-[#334155] dark:text-[#94A3B8]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#262626] text-xs space-y-1">
                <p className="font-bold text-black dark:text-white">{paymentModalOrder.title || paymentModalOrder.eventType}</p>
                <div className="flex justify-between text-[#1F2937] dark:text-[#94A3B8]">
                  <span>Total Price: ₹{(paymentModalOrder.sellingPrice || paymentModalOrder.totalPrice || paymentModalOrder.budget || 0).toLocaleString()}</span>
                  <span>Already Paid: ₹{(paymentModalOrder.advancePaid || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center pt-1.5 border-t border-[#E2E8F0] dark:border-[#262626] font-black text-[#76B900]">
                  <span>Payable Now:</span>
                  <span className="text-base">₹{Number(paymentForm.amount).toLocaleString()}</span>
                </div>
              </div>

              <form onSubmit={(e) => handleClientPaymentSubmit(e)} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-black dark:text-white mb-1">
                    Payment Amount (₹ INR)
                  </label>
                  <input
                    type="number"
                    min="100"
                    max={Math.max(100, (paymentModalOrder.sellingPrice || paymentModalOrder.totalPrice || paymentModalOrder.budget || 0) - (paymentModalOrder.advancePaid || 0))}
                    value={paymentForm.amount}
                    onChange={(e) => setPaymentForm({ ...paymentForm, amount: e.target.value })}
                    required
                    className="w-full h-10 px-3 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-bold text-black dark:text-white outline-none focus:border-[#76B900]"
                  />
                </div>

                {/* Option 1: Instant Online Checkout via Razorpay */}
                <div className="p-3.5 rounded-xl bg-[#76B900]/10 border border-[#76B900]/30 space-y-2.5 text-xs">
                  <div className="flex items-center justify-between font-bold text-black dark:text-white">
                    <span className="inline-flex items-center gap-1.5">
                      <CreditCard size={14} className="text-[#76B900]" />
                      <span>Option 1: Pay Online (Instant Confirmation)</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-[#5E9400] dark:text-[#9BE500]">
                      <Lock size={10} /> Razorpay
                    </span>
                  </div>
                  <p className="text-[11px] text-[#1F2937] dark:text-[#94A3B8]">
                    Pay securely via UPI, Credit/Debit Card, NetBanking, or Wallet. Your booking updates automatically.
                  </p>
                  <button
                    type="button"
                    disabled={submittingPayment || !paymentForm.amount || Number(paymentForm.amount) < 1}
                    onClick={handleRazorpayCheckout}
                    className="w-full h-11 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black shadow-md shadow-[#76B900]/20 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                  >
                    <ShieldCheck size={15} />
                    <span>
                      {submittingPayment ? "Opening Secure Checkout..." : `Pay ₹${Number(paymentForm.amount || 0).toLocaleString()} Securely`}
                    </span>
                  </button>
                </div>

                <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest text-[#64748B]">
                  <span className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#382C24]" />
                  <span>or</span>
                  <span className="h-px flex-1 bg-[#E2E8F0] dark:bg-[#382C24]" />
                </div>

                {/* Option 2: Direct Manual UPI / UTR Transfer (0% fee) */}
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#1F1A17]/70 border border-[#CBD5E1] dark:border-[#382C24] space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold text-black dark:text-white">
                    <span>Option 2: Direct UPI / QR (0% Fee)</span>
                    <span className="font-mono text-[#76B900]">coregig@upi</span>
                  </div>
                  <p className="text-[11px] text-[#1F2937] dark:text-[#94A3B8]">
                    Send ₹{Number(paymentForm.amount || 0).toLocaleString()} via GPay / PhonePe / Paytm, then enter your 12-digit UTR below for admin verification.
                  </p>
                  <input
                    type="text"
                    placeholder="Enter 12-digit UPI UTR / Ref No."
                    value={paymentForm.referenceId}
                    onChange={(e) => setPaymentForm({ ...paymentForm, referenceId: e.target.value })}
                    required
                    className="w-full h-9 px-3 rounded-lg border border-[#CBD5E1] dark:border-[#382C24] bg-white dark:bg-[#1F1A17] text-xs font-mono text-black dark:text-white outline-none focus:border-[#76B900]"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-1">
                  <button
                    type="submit"
                    disabled={submittingPayment}
                    className="w-full h-10 rounded-xl border border-[#76B900]/50 hover:bg-[#76B900]/10 text-black dark:text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
                  >
                    {submittingPayment ? "Submitting..." : `Submit Manual UPI UTR (₹${Number(paymentForm.amount || 0).toLocaleString()})`}
                  </button>

                  {/* Dev-only Instant Test Button (hidden in production; backend also rejects demo_gateway in prod) */}
                  {import.meta.env.DEV && (
                    <button
                      type="button"
                      disabled={submittingPayment}
                      onClick={() => handleClientPaymentSubmit(null, "demo_gateway")}
                      className="w-full h-10 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] hover:bg-[#F8FAFC] dark:hover:bg-[#1F1A17] text-xs font-bold text-[#1F2937] dark:text-[#94A3B8] flex items-center justify-center gap-1.5"
                    >
                      <Zap size={13} className="text-[#76B900]" />
                      <span>Instant Test Checkout (Dev Only)</span>
                    </button>
                  )}
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Client Booking Receipt / Escrow Invoice Modal */}
      <AnimatePresence>
        {receiptModalOrder && (
          <div
            className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-black/75 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setReceiptModalOrder(null);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              className="w-full max-w-lg bg-white dark:bg-[#171311] rounded-2xl border border-[#E2E8F0] dark:border-[#2D2825] shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#F1F5F9] dark:border-[#262626]">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#76B900] bg-[#76B900]/10 px-2 py-0.5 rounded">
                    Escrow Receipt #CR-{receiptModalOrder._id.slice(-6).toUpperCase()}
                  </span>
                  <h3 className="text-base font-black text-black dark:text-white mt-1">
                    {receiptModalOrder.title || receiptModalOrder.eventType}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setReceiptModalOrder(null)}
                  className="h-8 w-8 rounded-lg hover:bg-[#F1F5F9] dark:hover:bg-[#221B17] flex items-center justify-center text-[#334155] dark:text-[#94A3B8]"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-6 py-4 space-y-4 text-xs">
                <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#262626]">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#334155] dark:text-[#94A3B8]">Client</span>
                    <p className="font-bold text-black dark:text-white">{receiptModalOrder.customerName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold text-[#334155] dark:text-[#94A3B8]">Event Date & Venue</span>
                    <p className="font-bold text-black dark:text-white">
                      {formatDate(receiptModalOrder.eventDate)} &bull; {receiptModalOrder.eventLocation}
                    </p>
                  </div>
                </div>

                {(() => {
                  const total = receiptModalOrder.sellingPrice || receiptModalOrder.totalPrice || receiptModalOrder.budget || 0;
                  const paid = receiptModalOrder.advancePaid || 0;
                  const due = Math.max(0, total - paid);
                  return (
                    <div className="p-4 rounded-xl bg-[#76B900]/10 border border-[#76B900]/25 space-y-2">
                      <div className="flex justify-between text-[#1F2937] dark:text-[#94A3B8]">
                        <span>Total Package Price:</span>
                        <span className="font-bold text-black dark:text-white">₹{total.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-[#1F2937] dark:text-[#94A3B8]">
                        <span>Verified Paid (Escrow):</span>
                        <span className="font-bold text-[#76B900]">₹{paid.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between pt-2 border-t border-[#76B900]/20 font-black">
                        <span className="text-black dark:text-white">Balance Due:</span>
                        <span className="text-sm text-amber-500">₹{due.toLocaleString()}</span>
                      </div>
                    </div>
                  );
                })()}

                {(receiptModalOrder.payments || []).length > 0 && (
                  <div className="space-y-1.5">
                    <p className="text-[10px] uppercase font-bold text-[#334155] dark:text-[#94A3B8]">Transaction History</p>
                    {receiptModalOrder.payments.map((p, idx) => (
                      <div key={p._id || idx} className="flex items-center justify-between p-2.5 rounded-lg bg-[#F8FAFC] dark:bg-[#12100E] border border-[#E2E8F0] dark:border-[#262626]">
                        <div>
                          <span className="font-bold text-black dark:text-white uppercase">{p.type}</span>
                          <span className="text-[#334155] dark:text-[#94A3B8] font-mono ml-2">Ref: {p.referenceId}</span>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-[#76B900]">₹{(p.amount || 0).toLocaleString()}</span>
                          <span className="ml-2 text-[10px] uppercase text-[#334155] dark:text-[#94A3B8]">{p.status.replace("_", " ")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="px-6 py-3.5 border-t border-[#F1F5F9] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#14100E] flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setReceiptModalOrder(null)}
                  className="px-4 h-10 rounded-xl border border-[#CBD5E1] dark:border-[#382C24] text-xs font-bold text-[#1F2937] dark:text-[#94A3B8]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 h-10 rounded-xl bg-[#76B900] hover:bg-[#86c910] text-black text-xs font-black flex items-center gap-1.5"
                >
                  <FileText size={14} />
                  <span>Print / Save PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reusable Branded Confirmation Modal */}
      <ConfirmModal
        isOpen={Boolean(confirmDialog)}
        title={confirmDialog?.title}
        message={confirmDialog?.message}
        confirmLabel={confirmDialog?.confirmLabel}
        variant={confirmDialog?.variant || "primary"}
        loading={confirmLoading}
        onConfirm={async () => {
          if (!confirmDialog?.onConfirm) return;
          setConfirmLoading(true);
          try {
            await confirmDialog.onConfirm();
            setConfirmDialog(null);
          } finally {
            setConfirmLoading(false);
          }
        }}
        onCancel={() => {
          if (!confirmLoading) setConfirmDialog(null);
        }}
      />

    </div>
  );
};

export default UserDashboard;
