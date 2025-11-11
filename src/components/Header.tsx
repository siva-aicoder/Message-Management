import { LogOut } from 'lucide-react';

export default function Header() {
  return (
    <div className="bg-white shadow-sm px-6 py-4 flex justify-end items-center">
      <div className="flex items-center space-x-4">
        <span className="text-gray-700 font-medium">siva</span>
        <button className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors">
          <LogOut size={18} />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
