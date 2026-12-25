import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  Users,
  BarChart,
  Settings,
  LogOut,
  Menu,
  WifiOff
} from 'lucide-react';
import { useAuth } from '@/features/auth/AuthContext';
import { useOnlineStatus, useBreakpoint } from '@/hooks';
import { Avatar } from '@/components/ui/Avatar';
import { cn, getInitials } from '@/lib/utils';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { IS_MOCK_MODE } from '@/services/api';

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout, error } = useAuth();
  const isOnline = useOnlineStatus();
  const { isMobile } = useBreakpoint();
  const isDesktop = !isMobile;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Lessons', href: '/lessons', icon: BookOpen },
    ...(IS_MOCK_MODE ? [
      { name: 'Students', href: '/students', icon: Users },
      { name: 'Progress', href: '/progress', icon: BarChart },
    ] : []),
    { name: 'Offline Library', href: '/offline', icon: WifiOff },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  const sidebar = (
    <div className="flex h-full w-64 flex-col border-r border-white/10 bg-[#0D0D0F] text-zinc-100 shadow-sm">
      <div className="flex h-16 shrink-0 items-center border-b border-white/10 px-5">
        <img
          src="/images/palash-logo.png"
          alt="PALASH AI"
          className="h-11 w-auto object-contain brightness-110 drop-shadow-[0_2px_10px_rgba(232,120,54,0.35)]"
        />
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
        <nav className="mt-2 flex-1 space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cn(
                  isActive
                    ? 'bg-[#E87836]/15 text-[#E87836]'
                    : 'text-zinc-400 hover:bg-white/5 hover:text-zinc-100',
                  'group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-colors'
                )}
              >
                <item.icon
                  className={cn(
                    isActive ? 'text-[#E87836]' : 'text-zinc-500 group-hover:text-zinc-200',
                    'mr-3 h-5 w-5 shrink-0 transition-colors'
                  )}
                  aria-hidden="true"
                />
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex shrink-0 border-t border-white/10 p-4">
        <div className="group block w-full shrink-0">
          <div className="flex items-center">
            <Avatar fallback={getInitials(user?.name || 'User')} size="sm" />
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-zinc-100">{user?.name}</p>
              <p className="text-xs font-medium text-zinc-400">View profile</p>
            </div>
            <button
              onClick={logout}
              className="rounded-md p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
              title="Logout"
            >
              <LogOut className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex h-screen overflow-hidden bg-black text-zinc-100"
      onKeyDown={event => { if (event.key === 'Escape') setIsMobileMenuOpen(false); }}>
      {/* Mobile sidebar overlay */}
      {!isDesktop && isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/80 backdrop-blur-sm"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar component */}
      <div
        id="teacher-sidebar"
        inert={!isDesktop && !isMobileMenuOpen}
        className={cn(
          'fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0',
          !isDesktop && !isMobileMenuOpen ? '-translate-x-full' : 'translate-x-0'
        )}
      >
        {sidebar}
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-white/10 bg-[#0D0D0F] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            {!isDesktop && (
              <button
                type="button"
                aria-controls="teacher-sidebar"
                aria-expanded={isMobileMenuOpen}
                className="-ml-0.5 -mt-0.5 inline-flex h-12 w-12 items-center justify-center rounded-md text-zinc-300 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#E87836] md:hidden"
                onClick={toggleMobileMenu}
              >
                <span className="sr-only">Open sidebar</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            {!isDesktop && (
              <img
                src="/images/palash-logo.png"
                alt="PALASH AI"
                className="ml-2 h-8 w-auto object-contain brightness-110 md:hidden"
              />
            )}
          </div>

          <div className="flex items-center space-x-4">
            {!isOnline && (
              <Badge variant="warning" className="hidden sm:inline-flex">
                <WifiOff className="mr-1 h-3 w-3" />
                Offline Mode
              </Badge>
            )}
            <Button
              size="sm"
              className="rounded-full bg-[#E87836] px-4 font-semibold text-black hover:bg-[#F2A16D]"
              onClick={() => { setIsMobileMenuOpen(false); navigate('/lessons/create'); }}
            >
              Create Lesson
            </Button>
          </div>
        </header>

        {/* Main scrollable area */}
        <main className="flex-1 overflow-y-auto bg-black focus:outline-none">
          <div className="py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
              {error && <p role="alert" className="mb-4 text-red-400">{error}</p>}
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
