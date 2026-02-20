import React, { useState, useEffect, useRef } from 'react';
import {
  Users,
  UserCheck,
  Calendar,
  Activity,
  Ambulance,
  Bell,
  Menu,
  User,
  Search,
  BarChart3,
  Shield,
  Settings,
  Pill,
  FlaskConical,
  Plus,
  MoreVertical,
  CheckCircle,
  AlertCircle,
  Clock,
  MapPin,
  TrendingUp,
  Database,
  ArrowRight,
  LogOut,
  Mail,
  Smartphone,
  ChevronDown,
  ChevronRight,
  Filter,
  Megaphone,
  FileText,
  Download,
  Radio,
  Star,
  Lock,
  Eye,
  Key,
  Trash2,
  Edit3,
  Globe,
  X,
  ShieldAlert,
  Award,
  Briefcase,
  Stethoscope,
  ShieldCheck
} from 'lucide-react';

/**
 * SAGAR HOSPITAL ADMIN WEB PANEL - VERSION 4.2
 * Layout Update: Converted Half-Split Login to Full-Screen Unified Login
 * Theme Update: Transitioned core UI from Teal/Green to Blue
 */

// --- Mock Data ---

const INITIAL_STAFF = [
  { id: "DR001", name: "Dr. Rajesh Kumar", role: "Senior Doctor", dept: "Cardiology", status: "Active", access: ["EMR", "Rx", "IPD"] },
  { id: "DR002", name: "Dr. Sneha Gupta", role: "Junior Doctor", dept: "General Medicine", status: "Active", access: ["EMR", "Rx"] },
  { id: "ADM-01", name: "Sunil Verma", role: "System Admin", dept: "Operations", status: "Active", access: ["All"] },
  { id: "REC-04", name: "Megha S.", role: "Receptionist", dept: "Front Desk", status: "Active", access: ["Appointments", "Billing"] },
];

const ROLES_CONFIG = [
  {
    id: 1,
    title: "Doctor (Consultant)",
    users: 42,
    permissions: ["View Patient History", "Write Digital Rx", "Authorize Discharge", "Leave Planning"],
    level: "Clinical High"
  },
  {
    id: 2,
    title: "Reception / Front Desk",
    users: 12,
    permissions: ["Book Appointments", "Collect Payments", "Redirect Queues"],
    level: "Operational"
  },
  {
    id: 3,
    title: "Ward Nurse",
    users: 85,
    permissions: ["Update Vitals", "View IPD Census", "Medicine Logs"],
    level: "Clinical Mid"
  }
];

const LIVE_QUEUES = [
  { id: 1, doctor: "Dr. Rajesh Kumar", dept: "Cardiology", waiting: 8, avgTime: "12m", status: "On Track" },
  { id: 2, doctor: "Dr. Sneha Gupta", dept: "General Medicine", waiting: 14, avgTime: "25m", status: "Delayed" },
  { id: 3, doctor: "Dr. Vikram Rao", dept: "Orthopedics", waiting: 3, avgTime: "10m", status: "On Track" },
];

const PATIENTS = [
  { uhid: "SH-8899", name: "Rahul Sharma", age: 34, lastVisit: "17 Feb 2026", status: "In-Patient", mobile: "9876543210" },
  { uhid: "SH-9012", name: "Sneha Reddy", age: 28, lastVisit: "17 Feb 2026", status: "Out-Patient", mobile: "9876543211" },
  { uhid: "SH-7721", name: "Amit Verma", age: 45, lastVisit: "16 Feb 2026", status: "Out-Patient", mobile: "9876543212" },
  { uhid: "SH-1001", name: "Vikram Singh", age: 62, lastVisit: "10 Feb 2026", status: "ICU", mobile: "9876543213" },
];

const API_HEALTH = [
  { service: "Pharmacy Inventory API", status: "Healthy", latency: "14ms", endpoint: "api.sagar.hms/v1/pharmacy" },
  { service: "Lab Sync Engine", status: "Warning", latency: "850ms", endpoint: "api.sagar.hms/v1/lab" },
];

const SOS_FEED = [
  { id: "SOS-001", patient: "Anil Kumble", location: "Jayanagar 4th Block", status: "Dispatched", time: "3m ago" },
  { id: "SOS-002", patient: "Sunita M.", location: "JP Nagar, Phase 2", status: "In-Transit", time: "12m ago" },
];

const LEAVE_REQUESTS = [
  { id: "LR-101", doctor: "Dr. Rajesh Kumar", dates: "20 Feb - 22 Feb", reason: "Personal", coverage: "Dr. Sneha Gupta", status: "Pending" },
  { id: "LR-102", doctor: "Dr. Vikram Rao", dates: "25 Feb", reason: "Conference", coverage: "Dr. Amit T.", status: "Pending" },
];

const PHARMACY_ORDERS = [
  { id: "PH-991", patient: "Rahul Sharma", items: "Paracetamol, Amoxicillin", status: "Processing", type: "Home Delivery" },
  { id: "PH-992", patient: "Amit Verma", items: "Losartan 50mg", status: "Ready for Pickup", type: "In-Hospital" },
];

const LAB_BOOKINGS = [
  { id: "LB-441", patient: "Sneha Reddy", test: "Complete Blood Count (CBC)", date: "18 Feb 2026", status: "Sample Collected", type: "Home Collection" },
  { id: "LB-442", patient: "Vikram Singh", test: "Lipid Profile", date: "18 Feb 2026", status: "Pending", type: "Walk-in" },
];

const NEWS_EVENTS = [
  { id: "NE-01", title: "Free Cardiac Checkup Camp", date: "25 Feb 2026", type: "Camp", status: "Published" },
  { id: "NE-02", title: "New MRI Machine Inauguration", date: "28 Feb 2026", type: "Announcement", status: "Draft" },
];

// --- Sub-Components ---

const SplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(onFinish, 2000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="h-full w-full bg-blue-700 flex flex-col items-center justify-center text-white p-8">
      <div className="bg-white p-4 rounded-3xl shadow-2xl mb-6 animate-bounce">
        <Activity size={48} className="text-blue-700" />
      </div>
      <h1 className="text-3xl font-black tracking-tighter mb-1 uppercase">Sagar Hospital</h1>
      <p className="text-blue-200 text-sm font-medium tracking-[0.3em] uppercase">Control Center</p>
    </div>
  );
};

const LoginScreen = ({ onLogin }) => (
  <div className="h-full w-full flex items-center justify-center bg-[#F1F5F9] p-6 relative overflow-hidden">
    {/* Decorative background elements */}
    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-blue-200/40 rounded-full blur-[100px]" />
    <div className="absolute bottom-[-10%] left-[-5%] w-96 h-96 bg-indigo-200/40 rounded-full blur-[100px]" />

    <div className="w-full max-w-[500px] bg-white rounded-[3rem] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.1)] border border-white p-10 lg:p-14 relative z-10 animate-fade-in">
      <div className="mb-12 text-center">
        {/* Sagar Hospital Integrated Logo */}
        <div className="inline-flex flex-col items-center mb-10 group">
          <div className="bg-blue-700 p-5 rounded-[2rem] shadow-xl shadow-blue-200 group-hover:scale-110 transition-transform duration-500">
            <Stethoscope size={48} className="text-white" />
          </div>
          <div className="mt-4">
            <h2 className="text-2xl font-black text-blue-900 tracking-tighter leading-none uppercase">Sagar Hospital</h2>
            <p className="text-[10px] font-black text-blue-600/40 uppercase tracking-[0.4em] mt-1">Management Portal</p>
          </div>
        </div>

        <h1 className="text-3xl font-black text-gray-900 tracking-tighter uppercase leading-none">Admin Sign-In</h1>
        <p className="text-gray-400 mt-3 text-sm font-bold uppercase tracking-widest leading-none">Secure Management access</p>
      </div>

      <div className="space-y-6">
        <div className="group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block group-focus-within:text-blue-600 transition-colors">Administrator ID</label>
          <div className="relative">
            <User className="absolute left-5 top-5 text-gray-300 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input type="text" defaultValue="ADMIN_SAGAR_01" className="w-full bg-gray-50 border-2 border-gray-100 pl-14 pr-4 py-5 rounded-[1.5rem] text-lg font-bold text-gray-800 outline-none focus:border-blue-600 focus:bg-white transition-all shadow-inner" />
          </div>
        </div>
        <div className="group">
          <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1 mb-2 block group-focus-within:text-blue-600 transition-colors">Security Password</label>
          <div className="relative">
            <Lock className="absolute left-5 top-5 text-gray-300 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input type="password" defaultValue="........" className="w-full bg-gray-50 border-2 border-gray-100 pl-14 pr-14 py-5 rounded-[1.5rem] text-lg font-bold text-gray-800 outline-none focus:border-blue-600 focus:bg-white transition-all shadow-inner" />
            <button className="absolute right-5 top-5 text-gray-300 hover:text-blue-600 transition-colors"><Eye size={20} /></button>
          </div>
        </div>
      </div>

      <button onClick={onLogin} className="w-full bg-blue-700 text-white h-16 rounded-[1.5rem] font-black text-sm uppercase tracking-[0.2em] mt-10 shadow-2xl shadow-blue-100 active:scale-95 transition-all">
        Login with mobile number
      </button>

      <div className="mt-12 text-center border-t border-gray-50 pt-8 opacity-40">
        <p className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em] leading-relaxed">
          Authorized Internal Personnel Only<br />
          © 2026 Sagar Hospital Systems
        </p>
      </div>
    </div>
  </div>
);

const StatCard = ({ title, value, change, icon: Icon, color }) => (
  <div className="bg-white p-6 rounded-[2.5rem] shadow-sm border border-gray-100 flex items-start justify-between hover:shadow-xl transition-all group min-w-0 overflow-hidden">
    <div className="min-w-0 flex-1">
      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1 truncate">{title}</p>
      <h3 className="text-2xl font-black text-gray-800 tracking-tighter truncate">{value}</h3>
      <p className={`text-[10px] font-bold mt-2 truncate ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
        {change} <span className="text-gray-300 font-medium tracking-tight">vs last month</span>
      </p>
    </div>
    <div className={`p-3 rounded-xl ${color} bg-opacity-10 flex items-center justify-center group-hover:scale-110 transition-transform ml-4 shrink-0`}>
      <Icon size={20} className={color.replace('bg-', 'text-').replace('500', '600')} />
    </div>
  </div>
);

const SidebarItem = ({ active, label, icon: Icon, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all mb-1.5 ${active ? 'bg-blue-700 text-white shadow-xl shadow-blue-200 scale-[1.03]' : 'text-gray-500 hover:bg-blue-50 hover:text-blue-700'}`}
  >
    <Icon size={20} strokeWidth={active ? 3 : 2} className="shrink-0" />
    <span className="truncate">{label}</span>
  </button>
);

// --- Main App Controller ---

export default function App() {
  const [screen, setScreen] = useState('splash');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setSidebarOpen] = useState(true);
  const [modal, setModal] = useState(null);
  const [activeItem, setActiveItem] = useState(null);

  const [staffList, setStaffList] = useState(INITIAL_STAFF);
  const [queues, setQueues] = useState(LIVE_QUEUES);
  const [roles, setRoles] = useState(ROLES_CONFIG);

  const [leaveRequests, setLeaveRequests] = useState(LEAVE_REQUESTS);
  const [pharmacyOrders, setPharmacyOrders] = useState(PHARMACY_ORDERS);
  const [labBookings, setLabBookings] = useState(LAB_BOOKINGS);
  const [newsEvents, setNewsEvents] = useState(NEWS_EVENTS);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <div className="space-y-10 animate-fade-in">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard title="Patient Index" value="12,842" change="+14%" icon={Users} color="bg-indigo-500" />
              <StatCard title="Active Staff" value={staffList.length.toString()} change="+2%" icon={UserCheck} color="bg-blue-500" />
              <StatCard title="Op. Revenue" value="₹42.8L" change="+8%" icon={TrendingUp} color="bg-green-500" />
              <StatCard title="Emergency SOS" value="02" change="-10%" icon={Ambulance} color="bg-red-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white p-8 rounded-[3.5rem] border border-gray-100 shadow-sm overflow-hidden">
                <div className="flex justify-between items-center mb-10 flex-wrap gap-4">
                  <h3 className="text-xl font-black text-gray-800 tracking-tighter uppercase">Clinical Traffic Trends</h3>
                  <div className="flex gap-2 bg-gray-50 p-1 rounded-xl">
                    <button className="px-4 py-2 bg-white shadow text-blue-700 rounded-lg text-[10px] font-black uppercase">Monthly</button>
                    <button className="px-4 py-2 text-gray-400 rounded-lg text-[10px] font-black uppercase">Weekly</button>
                  </div>
                </div>
                <div className="h-64 flex items-end justify-between gap-4 px-4">
                  {[45, 60, 30, 80, 55, 90, 70, 40, 85, 50, 75, 65].map((h, i) => (
                    <div key={i} className="w-full bg-blue-50 rounded-t-2xl relative group cursor-pointer" style={{ height: `${h}%` }}>
                      <div className="absolute inset-0 bg-blue-600 rounded-t-2xl opacity-0 group-hover:opacity-100 transition-all shadow-xl" />
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-8 rounded-[3.5rem] border border-gray-100 shadow-sm flex flex-col items-center justify-center text-center">
                <div className="w-20 h-20 bg-red-50 text-red-600 rounded-full flex items-center justify-center mb-6 animate-pulse border-2 border-red-100 shadow-inner">
                  <Ambulance size={32} />
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-2 uppercase tracking-tighter leading-tight">Live SOS Alerts</h3>
                <p className="text-xs text-gray-400 font-medium px-4 mb-8 leading-relaxed">2 Active emergency requests detected in perimeter.</p>
                <button className="w-full py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-red-100 active:scale-95 transition-all">SOS Console</button>
              </div>
            </div>
          </div>
        );

      case 'onboarding':
        return (
          <div className="bg-white rounded-[3.5rem] border border-gray-100 shadow-sm overflow-hidden animate-fade-in">
            <div className="p-10 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6 bg-gray-50/20">
              <div>
                <h2 className="text-2xl font-black text-gray-800 tracking-tighter uppercase leading-tight">Professional Registry</h2>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Onboard and manage hospital staff credentials</p>
              </div>
              <button onClick={() => setModal('add-staff')} className="shrink-0 bg-blue-700 text-white px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center gap-3">
                <Plus size={20} /> Onboard New
              </button>
            </div>
            <div className="p-10 overflow-x-auto min-w-full">
              <table className="w-full text-left min-w-[700px]">
                <thead>
                  <tr className="text-[10px] font-black text-gray-300 uppercase tracking-widest border-b border-gray-100">
                    <th className="pb-8 pl-4">Identification</th>
                    <th className="pb-8">Role</th>
                    <th className="pb-8">Dept.</th>
                    <th className="pb-8">Status</th>
                    <th className="pb-8 text-right pr-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {staffList.map(person => (
                    <tr key={person.id} className="group hover:bg-blue-50/30 transition-colors">
                      <td className="py-7 pl-4">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-700 text-xs font-black border border-blue-100 shrink-0">
                            {person.name.charAt(0)}
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-black text-gray-800 tracking-tight truncate leading-none mb-1.5">{person.name}</p>
                            <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest truncate leading-none">{person.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-7">
                        <span className="text-[9px] font-black text-blue-700 uppercase bg-blue-50 px-2 py-1 rounded-lg border border-blue-100">{person.role}</span>
                      </td>
                      <td className="py-7 text-xs font-black text-gray-400 uppercase tracking-tighter truncate">{person.dept}</td>
                      <td className="py-7">
                        <span className="text-[9px] font-black uppercase px-3 py-1 rounded-full bg-green-50 text-green-600 border border-green-100 whitespace-nowrap">Verified</span>
                      </td>
                      <td className="py-7 text-right pr-4">
                        <button className="p-2.5 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-red-500 transition-all shadow-sm active:scale-90"><Trash2 size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'roles':
        return (
          <div className="space-y-10 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {roles.map(role => (
                <div key={role.id} className="bg-white p-8 rounded-[3.5rem] border border-gray-100 shadow-sm relative overflow-hidden group hover:shadow-2xl hover:shadow-blue-50 transition-all flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className="p-4 bg-blue-50 text-blue-700 rounded-[1.2rem] shadow-sm shrink-0"><Shield size={24} /></div>
                    <span className="text-[10px] font-black text-gray-400 bg-gray-50 px-2.5 py-1.5 rounded-xl border border-gray-100 whitespace-nowrap">{role.users} Staff</span>
                  </div>
                  <h4 className="text-xl font-black text-gray-800 tracking-tighter uppercase mb-1 leading-none">{role.title}</h4>
                  <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-8">{role.level} Access</p>

                  <div className="space-y-3 mb-10 flex-1">
                    {role.permissions.map(p => (
                      <div key={p} className="flex items-start gap-3 text-[11px] font-bold text-gray-500">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1 shrink-0" /> <span className="leading-tight">{p}</span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => { setActiveItem(role); setModal('edit-matrix'); }}
                    className="w-full py-4 bg-blue-700 text-white rounded-[1.2rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all mt-auto"
                  >
                    Edit Matrix
                  </button>
                </div>
              ))}
            </div>
          </div>
        );

      case 'appointments':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="bg-white p-8 lg:p-12 rounded-[3.5rem] border border-gray-100 shadow-sm">
              <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
                <h2 className="text-2xl font-black text-gray-800 tracking-tighter uppercase leading-none">Queue Monitoring Hub</h2>
                <div className="p-3 bg-blue-50 text-blue-600 rounded-[1.2rem]"><Calendar size={28} /></div>
              </div>
              <div className="space-y-6">
                {queues.map(q => (
                  <div key={q.id} className="p-6 lg:p-8 rounded-[2.5rem] border-2 border-gray-50 bg-gray-50/30 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-white hover:border-blue-100 transition-all min-w-0">
                    <div className="flex items-center gap-6 min-w-0">
                      <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-blue-600 border border-gray-100 shrink-0">
                        <Clock size={28} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-lg font-black text-gray-800 tracking-tighter uppercase leading-none mb-2 truncate">{q.doctor}</h4>
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest truncate">{q.dept} • {q.waiting} Pending</p>
                        <div className="flex items-center gap-4 mt-4 flex-wrap">
                          <span className={`text-[10px] font-black uppercase px-2.5 py-0.5 rounded-lg ${q.status === 'Delayed' ? 'bg-red-500 text-white' : 'bg-blue-600 text-white'}`}>{q.status}</span>
                          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Wait: {q.avgTime}</span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => setModal('override')} className="shrink-0 w-full md:w-auto px-8 py-4 bg-red-600 text-white rounded-[1.5rem] font-black text-[10px] uppercase tracking-[0.2em] shadow-xl active:scale-95 transition-all">Manual Override</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="max-w-4xl mx-auto animate-fade-in">
            <div className="bg-white p-12 rounded-[3.5rem] border border-gray-100 shadow-2xl relative overflow-hidden text-left">
              <h2 className="text-3xl font-black text-gray-800 tracking-tighter uppercase mb-1 leading-none">Broadcast Engine</h2>
              <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-12">HMS Communication Pad • MOM 3.5</p>
              <div className="space-y-10">
                <div>
                  <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4 block ml-1 leading-none">Target Segment</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <button className="p-6 rounded-[1.5rem] border-4 border-blue-600 bg-blue-50 text-blue-800 font-black text-[10px] uppercase shadow-xl transition-all">All Patients</button>
                    <button className="p-6 rounded-[1.5rem] border-4 border-gray-100 bg-white text-gray-300 font-black text-[10px] uppercase hover:border-blue-200 transition-all">Clinical Staff</button>
                    <button className="p-6 rounded-[1.5rem] border-4 border-gray-100 bg-white text-gray-300 font-black text-[10px] uppercase hover:border-blue-200 transition-all">SOS Operators</button>
                  </div>
                </div>
                <div className="space-y-6">
                  <input type="text" placeholder="Notification Title..." className="w-full bg-gray-50 p-6 rounded-[1.5rem] border-2 border-gray-100 outline-none focus:border-blue-500 font-black text-gray-800 text-xl shadow-inner leading-none" />
                  <textarea rows="4" className="w-full bg-gray-50 p-8 rounded-[2rem] border-2 border-gray-100 outline-none focus:border-blue-500 font-medium text-gray-600 text-lg shadow-inner resize-none" placeholder="Enter clinical alert content..."></textarea>
                </div>
                <button className="w-full bg-blue-700 text-white py-6 rounded-[1.8rem] font-black uppercase tracking-[0.2em] shadow-2xl active:scale-95 transition-all flex items-center justify-center gap-4">
                  <Megaphone size={20} /> Dispatch Network Update
                </button>
              </div>
            </div>
          </div>
        );

      case 'integrations':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 animate-fade-in">
            <div className="bg-white p-12 rounded-[4rem] border border-gray-100 shadow-xl">
              <div className="flex items-center gap-5 mb-10">
                <div className="p-4 bg-blue-50 text-blue-700 rounded-[1.5rem] shadow-sm shrink-0"><Settings size={32} /></div>
                <h3 className="text-2xl font-black text-gray-800 tracking-tighter uppercase leading-none truncate">Gateway Health</h3>
              </div>
              <div className="space-y-5">
                {API_HEALTH.map((api, idx) => (
                  <div key={idx} className="p-6 bg-gray-50/50 rounded-[2rem] border-2 border-gray-100 flex items-center justify-between hover:bg-white hover:border-blue-100 group transition-all min-w-0">
                    <div className="min-w-0 flex-1 pr-4">
                      <p className="text-sm font-black text-gray-800 group-hover:text-blue-600 uppercase tracking-tighter transition-colors truncate leading-none mb-1">{api.service}</p>
                      <p className="text-[9px] font-black uppercase text-gray-300 tracking-[0.2em] truncate leading-none">{api.endpoint}</p>
                    </div>
                    <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-xl border border-gray-100 shrink-0">
                      <div className={`w-2.5 h-2.5 rounded-full ${api.status === 'Healthy' ? 'bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]' : 'bg-orange-500 animate-pulse'}`} />
                      <span className="text-[9px] font-black uppercase text-gray-500">{api.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-blue-700 p-12 rounded-[4rem] text-white shadow-2xl relative overflow-hidden flex flex-col justify-center items-center text-center">
              <div className="absolute top-0 right-0 p-10 opacity-10 rotate-12 shrink-0"><Database size={250} /></div>
              <h3 className="text-3xl font-black mb-4 uppercase tracking-tighter leading-none">Master Registry</h3>
              <p className="text-blue-100 font-bold px-10 mb-12 text-sm uppercase tracking-widest opacity-80 leading-relaxed">Centralized Clinical Repository mirrors 100% successful.</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                <button className="py-5 bg-white text-blue-800 rounded-[1.5rem] font-black uppercase tracking-widest text-[9px] shadow-2xl active:scale-95 transition-all">Manual Backup</button>
                <button className="py-5 bg-blue-600/50 text-white border-4 border-white/20 rounded-[1.5rem] font-black uppercase tracking-widest text-[9px] active:scale-95 transition-all">Security Audit</button>
              </div>
            </div>
          </div>
        );

      case 'patients':
        return (
          <div className="bg-white rounded-[4rem] border border-gray-100 shadow-xl overflow-hidden animate-fade-in">
            <div className="p-10 border-b border-gray-50 flex flex-col lg:flex-row items-center justify-between gap-6 bg-gray-50/20">
              <div className="min-w-0">
                <h2 className="text-2xl font-black text-gray-800 tracking-tighter uppercase leading-none truncate">Patient Database</h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-1 leading-none">Universal Encounter Master Registry</p>
              </div>
              <div className="relative w-full lg:w-96 shrink-0">
                <Search size={20} className="absolute left-6 top-4.5 text-gray-300" />
                <input type="text" placeholder="Search Index..." className="bg-white pl-16 pr-8 py-4.5 rounded-[1.8rem] border-2 border-gray-100 outline-none focus:border-blue-500 text-sm font-bold text-gray-700 shadow-inner w-full transition-all" />
              </div>
            </div>
            <div className="p-10 overflow-x-auto min-w-full">
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="text-[10px] font-black text-gray-300 uppercase tracking-widest border-b border-gray-100">
                    <th className="pb-8 pl-4">Patient UHID</th>
                    <th className="pb-8">Profile Details</th>
                    <th className="pb-8">Contact Mobile</th>
                    <th className="pb-8">Status</th>
                    <th className="pb-8 text-right pr-4">Records</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {PATIENTS.map(p => (
                    <tr key={p.uhid} className="group hover:bg-blue-50/30 transition-colors">
                      <td className="py-8 pl-4 text-sm font-black text-blue-600 tracking-tighter">{p.uhid}</td>
                      <td className="py-8">
                        <p className="text-sm font-black text-gray-800 leading-none mb-2 uppercase truncate">{p.name}</p>
                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest truncate">{p.age} Yrs • Active Enc.</p>
                      </td>
                      <td className="py-8 font-black text-gray-400 text-xs tracking-widest whitespace-nowrap">+91 {p.mobile}</td>
                      <td className="py-8">
                        <span className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-xl border whitespace-nowrap leading-none ${p.status === 'ICU' ? 'bg-red-50 text-red-600 border-red-100 shadow-sm' : 'bg-gray-100 text-gray-500 border-gray-200'}`}>{p.status}</span>
                      </td>
                      <td className="py-8 text-right pr-4 shrink-0">
                        <button className="p-3.5 bg-white border-2 border-gray-50 text-blue-600 rounded-2xl hover:bg-blue-700 hover:text-white transition-all shadow-sm active:scale-90"><FileText size={18} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'leaves':
        return (
          <div className="bg-white rounded-[4rem] border border-gray-100 shadow-xl overflow-hidden animate-fade-in">
            <div className="p-10 border-b border-gray-50 flex flex-col md:flex-row justify-between items-center gap-6 bg-gray-50/20">
              <div>
                <h2 className="text-2xl font-black text-gray-800 tracking-tighter uppercase leading-tight">Leave Approvals</h2>
                <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Doctor Leave & OPD Coverage Workflows</p>
              </div>
            </div>
            <div className="p-10 overflow-x-auto min-w-full">
              <table className="w-full text-left min-w-[800px]">
                <thead>
                  <tr className="text-[10px] font-black text-gray-300 uppercase tracking-widest border-b border-gray-100">
                    <th className="pb-8 pl-4">Doctor</th>
                    <th className="pb-8">Dates requested</th>
                    <th className="pb-8">Coverage Assignee</th>
                    <th className="pb-8">Reason</th>
                    <th className="pb-8 text-right pr-4">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leaveRequests.map(lr => (
                    <tr key={lr.id} className="group hover:bg-blue-50/30 transition-colors">
                      <td className="py-7 pl-4">
                        <p className="text-sm font-black text-gray-800 tracking-tight leading-none mb-1.5">{lr.doctor}</p>
                        <p className="text-[9px] text-gray-400 font-black uppercase tracking-widest leading-none">{lr.id}</p>
                      </td>
                      <td className="py-7 text-xs font-black text-blue-700 uppercase">{lr.dates}</td>
                      <td className="py-7">
                        <span className="text-[10px] font-black uppercase px-3 py-1.5 rounded-xl border bg-orange-50 text-orange-600 border-orange-100">{lr.coverage}</span>
                      </td>
                      <td className="py-7 text-xs font-bold text-gray-500">{lr.reason}</td>
                      <td className="py-7 text-right pr-4 flex justify-end gap-2">
                        <button className="p-2.5 bg-green-50 border border-green-100 rounded-xl text-green-600 hover:bg-green-600 hover:text-white transition-all shadow-sm active:scale-90"><CheckCircle size={16} /></button>
                        <button className="p-2.5 bg-red-50 border border-red-100 rounded-xl text-red-600 hover:bg-red-600 hover:text-white transition-all shadow-sm active:scale-90"><X size={16} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );

      case 'pharmacy-labs':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
            <div className="bg-white rounded-[3.5rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-50 bg-gray-50/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl"><Pill size={24} /></div>
                  <h2 className="text-xl font-black text-gray-800 tracking-tighter uppercase leading-none">Pharmacy Orders</h2>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {pharmacyOrders.map(po => (
                  <div key={po.id} className="p-5 border-2 border-gray-50 rounded-[2rem] hover:border-indigo-100 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-sm font-black text-gray-800 uppercase">{po.patient}</h4>
                      <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-600">{po.type}</span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium mb-4">{po.items}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{po.id}</span>
                      <button className="text-[10px] font-black text-white bg-indigo-600 px-4 py-2 rounded-xl uppercase tracking-wider active:scale-95 transition-all">Update Status</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-[3.5rem] border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-8 border-b border-gray-50 bg-gray-50/20 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl"><FlaskConical size={24} /></div>
                  <h2 className="text-xl font-black text-gray-800 tracking-tighter uppercase leading-none">Lab Bookings</h2>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {labBookings.map(lb => (
                  <div key={lb.id} className="p-5 border-2 border-gray-50 rounded-[2rem] hover:border-purple-100 transition-colors">
                    <div className="flex justify-between items-start mb-3">
                      <h4 className="text-sm font-black text-gray-800 uppercase">{lb.patient}</h4>
                      <span className="text-[9px] font-black uppercase px-2.5 py-1 rounded-lg bg-purple-50 text-purple-600">{lb.type}</span>
                    </div>
                    <p className="text-xs text-gray-500 font-bold mb-1">{lb.test}</p>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-4">{lb.date}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{lb.status}</span>
                      <button className="text-[10px] font-black text-white bg-purple-600 px-4 py-2 rounded-xl uppercase tracking-wider active:scale-95 transition-all">Upload Report</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'news':
        return (
          <div className="space-y-8 animate-fade-in">
            <div className="flex justify-between items-center bg-white p-8 rounded-[3rem] border border-gray-100 shadow-sm">
              <div>
                <h2 className="text-2xl font-black text-gray-800 tracking-tighter uppercase leading-none">News & Campaigns</h2>
                <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mt-2">Manage Patient-facing Events</p>
              </div>
              <button className="bg-blue-700 text-white px-8 py-4 rounded-[1.5rem] font-black text-xs uppercase tracking-widest shadow-xl active:scale-95 transition-all flex items-center gap-3">
                <Plus size={18} /> Publish New
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {newsEvents.map(ne => (
                <div key={ne.id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-4">
                      <span className={`text-[9px] font-black uppercase px-3 py-1.5 rounded-xl border ${ne.status === 'Published' ? 'bg-green-50 text-green-600 border-green-100' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>{ne.status}</span>
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{ne.date}</span>
                    </div>
                    <h3 className="text-xl font-black text-gray-800 uppercase leading-tight mb-2">{ne.title}</h3>
                    <p className="text-xs font-bold text-blue-600 uppercase tracking-wider">{ne.type}</p>
                  </div>
                  <div className="mt-8 flex gap-3">
                    <button className="flex-1 py-3 bg-gray-50 text-gray-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-gray-100 transition-colors">Edit</button>
                    <button className="flex-1 py-3 bg-red-50 text-red-500 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-red-100 transition-colors">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'ambulance':
        return (
          <div className="bg-white rounded-[4rem] border border-gray-100 shadow-xl overflow-hidden animate-fade-in">
            <div className="p-10 border-b border-gray-50 bg-red-50/30 flex items-center gap-6">
              <div className="w-16 h-16 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center shrink-0">
                <Ambulance size={32} />
              </div>
              <div>
                <h2 className="text-2xl font-black text-red-900 tracking-tighter uppercase leading-tight">Emergency Dispatch Console</h2>
                <p className="text-xs text-red-700/60 font-bold uppercase tracking-widest mt-1">Live SOS and Fleet Tracking</p>
              </div>
            </div>
            <div className="p-10 space-y-6">
              {SOS_FEED.map(sos => (
                <div key={sos.id} className="p-8 border-2 border-red-50 rounded-[2.5rem] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-red-50/50 transition-colors">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.6)]"></span>
                      <h4 className="text-lg font-black text-gray-800 uppercase tracking-tighter">{sos.patient}</h4>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-widest">
                      <MapPin size={14} /> {sos.location}
                    </div>
                  </div>
                  <div className="flex items-center gap-6 w-full md:w-auto">
                    <div className="text-right">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Status</p>
                      <p className="text-sm font-black text-red-600 uppercase">{sos.status}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Time Elapsed</p>
                      <p className="text-sm font-black text-gray-800 uppercase">{sos.time}</p>
                    </div>
                    <button className="px-6 py-4 bg-red-600 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest hover:bg-red-700 transition-colors shadow-lg shadow-red-200">Manage Unit</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (screen === 'splash') return <SplashScreen onFinish={() => setScreen('login')} />;
  if (screen === 'login') return <LoginScreen onLogin={() => setScreen('dashboard')} />;

  return (
    <div className="w-full h-screen bg-[#F8FAFC] flex font-sans selection:bg-blue-100 selection:text-blue-900 overflow-hidden">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; margin: 0; }
        .animate-fade-in { animation: fadeIn 0.4s cubic-bezier(0.4, 0, 0.2, 1); }
        @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-thumb { background: #E2E8F0; border-radius: 10px; }
        .scrollbar-hide::-webkit-scrollbar { display: none; }
      `}</style>

      {/* Sidebar Navigation */}
      <div className={`${isSidebarOpen ? 'w-80' : 'w-24'} bg-white border-r border-gray-100 h-full flex flex-col transition-all duration-500 relative z-30 shadow-[10px_0_40px_rgba(0,0,0,0.02)] shrink-0`}>
        <div className="p-10 mb-8 shrink-0">
          <div onClick={() => setActiveTab('dashboard')} className="flex items-center gap-4 overflow-hidden cursor-pointer group active:scale-95 transition-all">
            <div className="min-w-[48px] h-12 bg-blue-700 rounded-[1.2rem] flex items-center justify-center text-white shadow-[0_15px_30px_rgba(37,99,235,0.3)] shrink-0">
              <Activity size={28} />
            </div>
            {isSidebarOpen && <h1 className="text-xl font-black text-gray-800 tracking-tighter uppercase whitespace-nowrap leading-none truncate">Sagar HMS</h1>}
          </div>
        </div>

        <div className="flex-1 px-6 overflow-y-auto scrollbar-hide min-w-0">
          <p className={`text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-6 ml-2 transition-opacity duration-300 ${!isSidebarOpen && 'opacity-0 h-0 overflow-hidden'}`}>Authority</p>
          <SidebarItem active={activeTab === 'dashboard'} label={isSidebarOpen ? "Control Center" : ""} icon={BarChart3} onClick={() => setActiveTab('dashboard')} />
          <SidebarItem active={activeTab === 'onboarding'} label={isSidebarOpen ? "Staff Registry" : ""} icon={UserCheck} onClick={() => setActiveTab('onboarding')} />
          <SidebarItem active={activeTab === 'roles'} label={isSidebarOpen ? "Roles & Permissions" : ""} icon={Shield} onClick={() => setActiveTab('roles')} />
          <SidebarItem active={activeTab === 'leaves'} label={isSidebarOpen ? "Leave Approvals" : ""} icon={Calendar} onClick={() => setActiveTab('leaves')} />

          <div className="my-10 h-[1.5px] bg-gray-50 mx-4 rounded-full opacity-50 shrink-0" />
          <p className={`text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-6 ml-2 transition-opacity duration-300 ${!isSidebarOpen && 'opacity-0 h-0 overflow-hidden'}`}>Operations & Ops</p>
          <SidebarItem active={activeTab === 'appointments'} label={isSidebarOpen ? "Live OPD Queues" : ""} icon={Clock} onClick={() => setActiveTab('appointments')} />
          <SidebarItem active={activeTab === 'pharmacy-labs'} label={isSidebarOpen ? "Pharmacy & Labs" : ""} icon={FlaskConical} onClick={() => setActiveTab('pharmacy-labs')} />
          <SidebarItem active={activeTab === 'ambulance'} label={isSidebarOpen ? "Ambulance SOS" : ""} icon={Ambulance} onClick={() => setActiveTab('ambulance')} />
          <SidebarItem active={activeTab === 'patients'} label={isSidebarOpen ? "Patient Registry" : ""} icon={Database} onClick={() => setActiveTab('patients')} />

          <div className="my-10 h-[1.5px] bg-gray-50 mx-4 rounded-full opacity-50 shrink-0" />
          <p className={`text-[10px] font-black text-gray-300 uppercase tracking-[0.4em] mb-6 ml-2 transition-opacity duration-300 ${!isSidebarOpen && 'opacity-0 h-0 overflow-hidden'}`}>Communications</p>
          <SidebarItem active={activeTab === 'notifications'} label={isSidebarOpen ? "Broadcast Pad" : ""} icon={Megaphone} onClick={() => setActiveTab('notifications')} />
          <SidebarItem active={activeTab === 'news'} label={isSidebarOpen ? "News & Events" : ""} icon={Radio} onClick={() => setActiveTab('news')} />
          <SidebarItem active={activeTab === 'integrations'} label={isSidebarOpen ? "Gateways" : ""} icon={Settings} onClick={() => setActiveTab('integrations')} />
        </div>

        <div className="p-6 mt-auto space-y-4 shrink-0">
          <button onClick={() => setSidebarOpen(!isSidebarOpen)} className="w-full p-3.5 bg-gray-50 text-gray-400 rounded-3xl hover:bg-blue-50 hover:text-blue-700 transition-all flex justify-center shadow-inner active:scale-90 border border-transparent">
            {isSidebarOpen ? <ChevronDown className="rotate-90" /> : <ArrowRight />}
          </button>
          <div onClick={() => setScreen('login')} className="p-4 bg-red-50 rounded-[2rem] flex items-center gap-4 active:scale-95 transition-all cursor-pointer group border border-red-100 shadow-sm overflow-hidden min-w-0">
            <div className="w-10 h-10 rounded-2xl bg-red-100 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all shrink-0 shadow-sm"><LogOut size={18} /></div>
            {isSidebarOpen && <span className="text-[11px] font-black uppercase text-red-600 tracking-widest whitespace-nowrap truncate leading-none">Terminate</span>}
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        <header className="h-24 bg-white border-b border-gray-100 px-6 lg:px-12 flex items-center justify-between sticky top-0 z-20 shadow-sm shrink-0">
          <div className="flex items-center gap-10 flex-1 min-w-0">
            <div className="relative w-full max-w-[550px] group min-w-0">
              <Search size={22} className="absolute left-6 top-4.5 text-gray-300 group-focus-within:text-blue-600 transition-colors shrink-0" />
              <input type="text" placeholder="Search Master Clinical Index (UHID, Pro ID)..." className="w-full bg-gray-50 pl-16 pr-8 py-4.5 rounded-[2.2rem] text-sm font-bold text-gray-700 outline-none border-2 border-transparent focus:border-blue-100 focus:bg-white transition-all shadow-inner truncate" />
            </div>
          </div>
          <div className="flex items-center gap-6 lg:gap-8 shrink-0 ml-6">
            <div className="flex gap-3 lg:gap-4 shrink-0">
              <button className="p-3.5 text-gray-400 hover:bg-blue-50 hover:text-blue-600 rounded-3xl transition-all relative border-2 border-transparent active:scale-90 shadow-sm relative">
                <Mail size={22} />
                <span className="absolute top-4 right-4 w-2 h-2 bg-indigo-500 rounded-full border-2 border-white shadow-[0_0_12px_rgba(99,102,241,0.6)]" />
              </button>
              <button className="p-3.5 text-gray-400 hover:bg-blue-50 hover:text-blue-700 rounded-3xl active:scale-90 transition-all border-2 border-transparent shadow-sm"><Settings size={22} /></button>
            </div>
            <div className="h-12 w-[1.5px] bg-gray-100 mx-2 rounded-full opacity-50 shrink-0" />
            <div className="flex items-center gap-4 group cursor-pointer active:scale-95 transition-transform shrink-0">
              <div className="text-right hidden xl:block min-w-0 pr-1">
                <p className="text-sm font-black text-gray-800 leading-none mb-1.5 uppercase tracking-tighter truncate">Super Administrator</p>
                <p className="text-[9px] font-bold text-gray-400 uppercase tracking-[0.2em] leading-none opacity-60 truncate">HMS Authorization L5</p>
              </div>
              <div className="w-12 h-12 rounded-[1.3rem] bg-gradient-to-br from-blue-600 to-blue-800 shadow-2xl shadow-blue-200 flex items-center justify-center text-white font-black text-base border-2 border-white/30 shrink-0 select-none">
                <span className="leading-none text-center">SA</span>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-8 lg:p-12 scrollbar-hide bg-[#F8FAFC]/50 relative text-left min-w-0">
          <div className="mb-14 flex flex-col md:flex-row items-start md:items-end justify-between gap-8 min-w-0">
            <div className="min-w-0">
              <h1 className="text-4xl lg:text-5xl font-black text-gray-800 tracking-tighter uppercase leading-[0.8] mb-4 truncate">{activeTab}</h1>
              <div className="flex items-center gap-3 text-[10px] font-black text-gray-300 tracking-[0.3em] uppercase min-w-0">
                <Globe size={14} className="text-blue-600 shrink-0" />
                <span className="truncate">HMS SAGAR</span>
                <ChevronRight size={14} strokeWidth={4} className="text-gray-200 shrink-0" />
                <span className="text-blue-600 truncate">{activeTab} Hub</span>
              </div>
            </div>
            <div className="flex gap-4 shrink-0 max-w-full">
              <div className="bg-white border-2 border-gray-50 px-6 lg:px-8 py-4 rounded-[2rem] flex items-center gap-4 lg:gap-5 shadow-sm min-w-0 overflow-hidden">
                <div className="w-3.5 h-3.5 bg-green-500 rounded-full animate-pulse shadow-[0_0_15px_rgba(34,197,94,0.6)] shrink-0" />
                <span className="text-[11px] font-black uppercase text-gray-500 tracking-[0.2em] whitespace-nowrap truncate leading-none">Global Sync Active</span>
              </div>
            </div>
          </div>

          {renderContent()}

          {/* Modal Bridge Layer */}
          {modal && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-gray-900/40 backdrop-blur-xl p-10 animate-fade-in text-left">
              <div className="bg-white rounded-[4.5rem] shadow-[0_60px_150px_rgba(0,0,0,0.2)] w-full max-w-2xl overflow-hidden border-2 border-white/50 ring-1 ring-black/5">
                <div className="p-10 border-b border-gray-100 flex justify-between items-center bg-gray-50/30">
                  <div>
                    <h3 className="text-3xl font-black text-gray-800 uppercase tracking-tighter leading-none truncate">
                      {modal === 'add-staff' && 'Register Professional'}
                      {modal === 'edit-matrix' && `Edit Permissions`}
                      {modal === 'override' && 'Admin Override'}
                    </h3>
                    <p className="text-[11px] font-black text-gray-400 uppercase tracking-widest mt-2 leading-none opacity-60">High-Security Management Session</p>
                  </div>
                  <button onClick={() => setModal(null)} className="p-4 bg-white text-gray-400 hover:text-red-500 rounded-3xl shadow-sm border border-gray-100 transition-all active:scale-90 shrink-0"><X size={24} /></button>
                </div>

                <div className="p-12">
                  {modal === 'add-staff' && (
                    <div className="space-y-8">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 block ml-1 leading-none">Full Legal Name</label>
                          <input className="w-full p-5 bg-gray-50 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 border-2 border-transparent focus:border-blue-200 font-bold text-gray-800" placeholder="e.g. Dr. Aryan Khan" />
                        </div>
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 block ml-1 leading-none">Access ID</label>
                          <input className="w-full p-5 bg-gray-50 rounded-2xl outline-none focus:ring-4 focus:ring-blue-500/5 border-2 border-transparent focus:border-blue-200 font-bold text-gray-800" placeholder="+91 ..." />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 block ml-1 leading-none">Authorization Role</label>
                          <select className="w-full p-5 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-blue-200 font-black text-gray-800 uppercase text-xs appearance-none">
                            {ROLES_CONFIG.map(r => <option key={r.id}>{r.title}</option>)}
                          </select>
                        </div>
                        <div>
                          <label className="text-[11px] font-black text-gray-400 uppercase tracking-widest mb-3 block ml-1 leading-none">Dept. Node</label>
                          <select className="w-full p-5 bg-gray-50 rounded-2xl outline-none border-2 border-transparent focus:border-blue-200 font-black text-gray-800 uppercase text-xs appearance-none">
                            <option>Cardiology</option><option>IPD Post-Op</option><option>Labs</option>
                          </select>
                        </div>
                      </div>
                      <button onClick={() => setModal(null)} className="w-full py-6 bg-blue-700 text-white rounded-[1.8rem] font-black uppercase tracking-[0.2em] text-sm shadow-2xl active:scale-95 transition-all mt-6">Validate & Authorize</button>
                    </div>
                  )}

                  {modal === 'edit-matrix' && (
                    <div className="space-y-10">
                      <p className="text-xs font-black text-gray-400 leading-relaxed uppercase tracking-widest bg-blue-50 p-6 rounded-[2rem] border-2 border-blue-100 text-blue-700">MOM 3.2: Reconfigure access privileges for role cluster.</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {['History Logs', 'Digital Rx Signing', 'IPD Census', 'Billing Override', 'Staff Registry', 'Mass Alerts'].map(perm => (
                          <div key={perm} className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border-2 border-gray-100 hover:border-blue-100 transition-all cursor-pointer group shadow-sm">
                            <span className="text-[10px] font-black text-gray-500 uppercase tracking-tight group-hover:text-blue-700 transition-colors">{perm}</span>
                            <div className="w-12 h-6 bg-blue-600 rounded-full flex items-center px-1"><div className="w-4 h-4 bg-white rounded-full ml-auto shadow-lg" /></div>
                          </div>
                        ))}
                      </div>
                      <button onClick={() => setModal(null)} className="w-full py-6 bg-gray-900 text-white rounded-[2rem] font-black uppercase tracking-[0.2em] text-xs shadow-2xl active:scale-95 transition-all">Publish Updates</button>
                    </div>
                  )}

                  {modal === 'override' && (
                    <div className="space-y-10">
                      <div className="bg-red-50 p-8 rounded-[3rem] border-4 border-red-100 flex items-start gap-6 shadow-inner">
                        <ShieldAlert size={48} className="text-red-600 shrink-0" />
                        <div>
                          <h4 className="text-xl font-black text-red-900 uppercase tracking-tighter leading-none mb-2">Manual Override</h4>
                          <p className="text-xs font-bold text-red-700/70 leading-relaxed uppercase tracking-widest">Administrative intervention will reorganize waitlists. Action logged.</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <button onClick={() => setModal(null)} className="p-8 bg-gray-50 rounded-[2.5rem] border-4 border-gray-100 flex flex-col items-center gap-4 active:scale-95 transition-all group hover:border-red-400 shadow-sm">
                          <div className="p-5 bg-white rounded-2xl text-gray-200 group-hover:text-red-500 shadow-sm border-2 border-transparent group-hover:border-red-100 shrink-0"><Users size={36} /></div>
                          <span className="text-[11px] font-black uppercase tracking-widest text-gray-400 group-hover:text-red-600">Urgent Case Bump</span>
                        </button>
                        <button onClick={() => setModal(null)} className="p-8 bg-gray-50 rounded-[2.5rem] border-4 border-gray-100 flex flex-col items-center gap-4 active:scale-95 transition-all group hover:border-red-400 shadow-sm">
                          <div className="p-5 bg-white rounded-2xl text-gray-200 group-hover:text-red-500 shadow-sm border-2 border-transparent group-hover:border-red-100 shrink-0"><Clock size={36} /></div>
                          <span className="text-[11px] font-black uppercase tracking-widest text-gray-400 group-hover:text-red-600">Flush Delayed Queue</span>
                        </button>
                      </div>
                      <button onClick={() => setModal(null)} className="w-full py-4 text-gray-400 font-black uppercase tracking-[0.4em] text-[10px] hover:text-gray-800 transition-colors shrink-0">Abort Session</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}