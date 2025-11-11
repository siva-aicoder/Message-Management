import { Package, ShoppingCart, Truck, CreditCard, RotateCcw, BarChart3, Activity, Settings, MessageSquare } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const menuItems = [
  { path: '/messages', label: 'Messages', icon: MessageSquare },
  { path: '/stores', label: 'Stores', icon: ShoppingCart },
  { path: '/products', label: 'Products', icon: Package },
  { path: '/suppliers', label: 'Suppliers', icon: Truck },
  { path: '/credits', label: 'Credits', icon: CreditCard },
  { path: '/returns', label: 'Returns', icon: RotateCcw },
  { path: '/reports', label: 'Reports', icon: BarChart3 },
  { path: '/service-status', label: 'Service Status', icon: Activity },
  { path: '/admin', label: 'Admin', icon: Settings },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-[#1e3a5f] min-h-screen fixed left-0 top-0 text-white flex-shrink-0 overflow-y-auto">
      <div className="p-6">
        <h1 className="text-lg font-bold mb-8 text-white">Demo Message<br />Management</h1>
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-colors text-sm ${
                  isActive
                    ? 'bg-white/20 text-white'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
