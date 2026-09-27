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

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();
  const isOnline = useOnlineStatus();
  const { isDesktop } = useBreakpoint();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'My Lessons', href: '/lessons', icon: BookOpen },
    { name: 'Students', href: '/students', icon: Users },
    { name: 'Progress', href: '/progress', icon: BarChart },
    { name: 'Offline Library', href: '/offline', icon: WifiOff },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  // Close mobile menu on route change
  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  const Sidebar = () => (
    <div className="flex h-full flex-col bg-white border-r border-neutral-200 w-64 shadow-sm">
      <div className="flex h-16 shrink-0 items-center px-6 border-b border-neutral-200">
        <span className="text-xl font-bold text-brand-600 tracking-tight">PALASH AI</span>
      </div>
      <div className="flex flex-1 flex-col overflow-y-auto pt-5 pb-4">
        <nav className="mt-2 flex-1 space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = location.pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  isActive
                    ? 'bg-brand-50 text-brand-700'
                    : 'text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900',
                  'group flex items-center rounded-md px-3 py-2 text-sm font-medium transition-colors'
                )}
              >
                <item.icon
                  className={cn(
                    isActive ? 'text-brand-600' : 'text-neutral-400 group-hover:text-neutral-500',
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
      <div className="flex shrink-0 border-t border-neutral-200 p-4">
        <div className="group block w-full shrink-0">
          <div className="flex items-center">
            <Avatar fallback={getInitials(user?.name || 'User')} size="sm" />
            <div className="ml-3 flex-1">
              <p className="text-sm font-medium text-neutral-700">{user?.name}</p>
              <p className="text-xs font-medium text-neutral-500 group-hover:text-neutral-700">View profile</p>
            </div>
            <button
              onClick={logout}
              className="p-1 text-neutral-400 hover:text-neutral-500"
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
    <div className="flex h-screen overflow-hidden bg-surface-muted">
      {/* Mobile sidebar overlay */}
      {!isDesktop && isMobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-neutral-900/80 backdrop-blur-sm"
          onClick={toggleMobileMenu}
        />
      )}

      {/* Sidebar component */}
      <div
        className={cn(
          'fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0',
          !isDesktop && !isMobileMenuOpen ? '-translate-x-full' : 'translate-x-0'
        )}
      >
        <Sidebar />
      </div>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-neutral-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            {!isDesktop && (
              <button
                type="button"
                className="-ml-0.5 -mt-0.5 inline-flex h-12 w-12 items-center justify-center rounded-md text-neutral-500 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-brand-500 md:hidden"
                onClick={toggleMobileMenu}
              >
                <span className="sr-only">Open sidebar</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            )}
            {!isDesktop && <span className="ml-2 text-lg font-bold text-brand-600 md:hidden">PALASH AI</span>}
          </div>

          <div className="flex items-center space-x-4">
            {!isOnline && (
              <Badge variant="warning" className="hidden sm:inline-flex">
                <WifiOff className="mr-1 h-3 w-3" />
                Offline Mode
              </Badge>
            )}
            <Button variant="primary" size="sm" onClick={() => navigate('/lessons/create')}>
              Create Lesson
            </Button>
          </div>
        </header>

        {/* Main scrollable area */}
        <main className="flex-1 overflow-y-auto bg-surface-muted focus:outline-none">
          <div className="py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
              {children}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
