import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Users, 
  UserCheck, 
  Wallet, 
  Activity, 
  Star, 
  UserPlus, 
  LogOut,
  Bell,
  Search,
  Settings,
  ChevronRight,
  TrendingUp,
  ShieldAlert
} from 'lucide-react';

export default function DashboardPage() {
  const navigate = useNavigate();
  
  const adminString = localStorage.getItem('fanchat_admin');
  const admin = adminString ? JSON.parse(adminString) : null;

  useEffect(() => {
    const token = localStorage.getItem('fanchat_access_token');
    if (!token || !admin) {
      navigate('/login');
    }
  }, [navigate, admin]);

  const handleLogout = () => {
    localStorage.removeItem('fanchat_access_token');
    localStorage.removeItem('fanchat_refresh_token');
    localStorage.removeItem('fanchat_admin');
    navigate('/login');
  };

  if (!admin) return null;

  return (
    <div className="flex h-screen bg-fc-bg overflow-hidden text-fc-text font-inter">
      
      {/* Sidebar */}
      <aside className="w-64 bg-fc-surface border-r border-fc-border flex flex-col justify-between hidden md:flex shrink-0 z-10 shadow-[4px_0_24px_rgba(0,0,0,0.2)]">
        <div>
          {/* Logo Area */}
          <div className="h-20 flex items-center px-8 border-b border-fc-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-fc-primary to-fc-primary-light rounded-xl flex items-center justify-center font-bold text-white shadow-lg">
                FC
              </div>
              <span className="text-xl font-bold tracking-tight text-white">Fanchat</span>
            </div>
          </div>

          {/* Navigation */}
          <div className="p-4 space-y-1 mt-4">
            <p className="px-4 text-xs font-semibold text-fc-text-muted uppercase tracking-wider mb-2">Main Menu</p>
            
            <a href="#" className="flex items-center gap-3 px-4 py-3 bg-fc-primary/10 text-fc-primary rounded-xl transition-all font-medium border border-fc-primary/20">
              <Activity size={20} />
              <span>Dashboard</span>
            </a>
            
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-fc-text-muted hover:bg-fc-surface hover:text-white rounded-xl transition-all group">
              <Users size={20} className="group-hover:text-fc-primary-light transition-colors" />
              <span>Users</span>
            </a>
            
            <a href="#" className="flex items-center justify-between px-4 py-3 text-fc-text-muted hover:bg-fc-surface hover:text-white rounded-xl transition-all group">
              <div className="flex items-center gap-3">
                <Star size={20} className="group-hover:text-fc-warning transition-colors" />
                <span>Creators</span>
              </div>
              <span className="bg-fc-warning text-white text-[10px] font-bold px-2 py-0.5 rounded-full">18</span>
            </a>
            
            <a href="#" className="flex items-center gap-3 px-4 py-3 text-fc-text-muted hover:bg-fc-surface hover:text-white rounded-xl transition-all group">
              <Wallet size={20} className="group-hover:text-fc-success transition-colors" />
              <span>Wallet & Payouts</span>
            </a>

            <a href="#" className="flex items-center gap-3 px-4 py-3 text-fc-text-muted hover:bg-fc-surface hover:text-white rounded-xl transition-all group">
              <ShieldAlert size={20} className="group-hover:text-fc-danger transition-colors" />
              <span>Moderation</span>
            </a>
          </div>
        </div>

        {/* User Profile Footer */}
        <div className="p-4 border-t border-fc-border bg-fc-bg/30">
          <div className="flex items-center gap-3 px-2 py-2">
            <div className="w-10 h-10 rounded-full bg-fc-border flex items-center justify-center text-sm font-bold text-white shrink-0">
              {admin.username.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{admin.first_name || admin.username}</p>
              <p className="text-xs text-fc-text-muted truncate capitalize">{admin.role.replace('_', ' ')}</p>
            </div>
            <button onClick={handleLogout} className="p-2 text-fc-text-muted hover:text-fc-danger hover:bg-fc-danger/10 rounded-lg transition-colors" title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* Top Header */}
        <header className="h-20 border-b border-fc-border bg-fc-surface/80 backdrop-blur-md flex items-center justify-between px-8 shrink-0 z-10 sticky top-0">
          <div className="flex items-center gap-4 flex-1">
            <div className="relative w-full max-w-md hidden lg:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-fc-text-muted" size={18} />
              <input 
                type="text" 
                placeholder="Search users, creators, or transactions..." 
                className="w-full bg-fc-bg border border-fc-border rounded-full py-2 pl-10 pr-4 text-sm focus:border-fc-primary focus:ring-1 focus:ring-fc-primary outline-none transition-all placeholder-fc-text-muted text-white"
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <button className="p-2 relative text-fc-text-muted hover:text-white transition-colors">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-fc-danger rounded-full border border-fc-surface"></span>
            </button>
            <button className="p-2 text-fc-text-muted hover:text-white transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Scrollable Main Content */}
        <main className="flex-1 overflow-y-auto p-8 relative">
          
          {/* Decorative background blur */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-fc-primary/5 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none"></div>

          <div className="flex justify-between items-end mb-8 relative z-10">
            <div>
              <h1 className="text-3xl font-bold text-white mb-1 tracking-tight">Platform Overview</h1>
              <p className="text-fc-text-muted">Here's what's happening on Fanchat today.</p>
            </div>
            
            <div className="flex items-center gap-2 bg-fc-surface border border-fc-border rounded-lg p-1">
              <button className="px-4 py-1.5 text-sm rounded-md bg-fc-border text-white shadow-sm font-medium">Today</button>
              <button className="px-4 py-1.5 text-sm rounded-md text-fc-text-muted hover:text-white transition-colors font-medium">7D</button>
              <button className="px-4 py-1.5 text-sm rounded-md text-fc-text-muted hover:text-white transition-colors font-medium">30D</button>
            </div>
          </div>

          {/* KPI Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-8 relative z-10">
            
            {/* Card 1 */}
            <div className="card hover:border-fc-primary/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-fc-primary/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-fc-primary/10 flex items-center justify-center text-fc-primary">
                  <Users size={24} />
                </div>
                <span className="flex items-center gap-1 text-fc-success text-sm font-medium bg-fc-success/10 px-2 py-1 rounded-md">
                  <TrendingUp size={14} /> +12.5%
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">24.5k</h3>
                <p className="text-sm text-fc-text-muted font-medium">Total Active Fans</p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="card hover:border-fc-primary/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-fc-primary/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-fc-primary/10 flex items-center justify-center text-fc-primary">
                  <Star size={24} />
                </div>
                <span className="flex items-center gap-1 text-fc-success text-sm font-medium bg-fc-success/10 px-2 py-1 rounded-md">
                  <TrendingUp size={14} /> +4.2%
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">1,204</h3>
                <p className="text-sm text-fc-text-muted font-medium">Approved Creators</p>
              </div>
            </div>

            {/* Card 3 - Attention Needed */}
            <div className="card border-fc-warning/40 shadow-[0_0_15px_rgba(245,158,11,0.1)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-fc-warning/5 rounded-full -mr-10 -mt-10"></div>
              <div className="absolute top-0 left-0 w-1 h-full bg-fc-warning"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-fc-warning/15 flex items-center justify-center text-fc-warning">
                  <UserCheck size={24} />
                </div>
                <span className="bg-fc-warning text-white text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                  Action Required
                </span>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">18</h3>
                <p className="text-sm text-fc-warning/80 font-medium">Pending KYC Reviews</p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="card hover:border-fc-success/50 transition-colors group relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-fc-success/5 rounded-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-xl bg-fc-success/10 flex items-center justify-center text-fc-success">
                  <Wallet size={24} />
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white mb-1">450k <span className="text-lg font-normal text-fc-text-muted">Coins</span></h3>
                <p className="text-sm text-fc-text-muted font-medium">Economy Volume (24h)</p>
              </div>
            </div>

          </div>

          {/* Main Content Sections */}
          <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 relative z-10">
            
            {/* Chart Area */}
            <div className="xl:col-span-2 card flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-white">Revenue & Growth</h2>
                <button className="text-sm text-fc-primary hover:text-fc-primary-light font-medium flex items-center">
                  Full Report <ChevronRight size={16} />
                </button>
              </div>
              <div className="flex-1 bg-fc-bg/50 border border-fc-border border-dashed rounded-lg flex items-center justify-center min-h-[300px]">
                <p className="text-fc-text-muted flex flex-col items-center gap-2">
                  <Activity size={32} className="opacity-20" />
                  <span>Chart integration pending (Recharts)</span>
                </p>
              </div>
            </div>

            {/* Activity Feed */}
            <div className="card flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-white">Live Activity</h2>
                <span className="flex items-center gap-1.5 text-xs font-medium text-fc-success bg-fc-success/10 px-2 py-1 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-fc-success animate-pulse"></span>
                  Live
                </span>
              </div>
              
              <div className="flex-1 space-y-5">
                
                <div className="flex items-start gap-4">
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-fc-border flex items-center justify-center text-white font-medium text-sm">
                      A
                    </div>
                    <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-fc-success border-2 border-fc-surface rounded-full"></span>
                  </div>
                  <div className="flex-1 min-w-0 pb-5 border-b border-fc-border/50">
                    <p className="text-sm text-white font-medium truncate"><span className="text-fc-primary-light">@alex_fan</span> just registered</p>
                    <p className="text-xs text-fc-text-muted mt-1">5 mins ago via Google Auth</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-fc-warning/20 text-fc-warning flex items-center justify-center shrink-0">
                    <ShieldAlert size={18} />
                  </div>
                  <div className="flex-1 min-w-0 pb-5 border-b border-fc-border/50">
                    <p className="text-sm text-white font-medium leading-snug">Creator <span className="text-fc-warning">@sam_creator</span> submitted KYC for review</p>
                    <p className="text-xs text-fc-text-muted mt-1">15 mins ago</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-fc-success/20 text-fc-success flex items-center justify-center shrink-0">
                    <Wallet size={18} />
                  </div>
                  <div className="flex-1 min-w-0 pb-2">
                    <p className="text-sm text-white font-medium leading-snug">Large top-up detected</p>
                    <p className="text-xs text-fc-text-muted mt-1">@maria22 purchased 10,000 coins</p>
                  </div>
                </div>

              </div>
              
              <button className="w-full mt-4 py-2.5 bg-fc-bg hover:bg-fc-border text-fc-text transition-colors rounded-lg text-sm font-medium border border-fc-border">
                View All Activity
              </button>
            </div>
            
          </div>

        </main>
      </div>
    </div>
  );
}
