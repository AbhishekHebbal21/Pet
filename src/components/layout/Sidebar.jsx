import React from 'react';
import { usePetContext } from '../../context/PetContext';
import {
  LayoutDashboard,
  Clock,
  ShieldCheck,
  Apple,
  CalendarDays,
  Activity,
  QrCode,
  AlertOctagon,
} from 'lucide-react';

export const Sidebar = () => {
  const { activeTab, setActiveTab, vaccines, appointments, activePet, dailyRoutine } = usePetContext();

  // Overdue count
  const overdueCount = vaccines.filter((v) => v.status === 'Overdue').length;
  // Upcoming appointments count
  const upcomingCount = appointments.filter(
    (a) => a.petId === activePet?.id && a.status === 'Confirmed'
  ).length;

  // Pending daily routine count
  const pendingMeds = (dailyRoutine?.medications || []).filter((m) => !m.taken).length;

  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      badge: null,
    },
    {
      id: 'routine',
      label: 'Daily Care & Routine',
      icon: Clock,
      badge: pendingMeds > 0 ? `${pendingMeds} med` : null,
      badgeColor: 'bg-honey-100 text-honey-800',
    },
    {
      id: 'passport',
      label: 'Passport & Records',
      icon: ShieldCheck,
      badge: overdueCount > 0 ? `${overdueCount} due` : null,
      badgeColor: 'bg-rose-100 text-rose-700',
    },
    {
      id: 'nutrition',
      label: 'Nutrition & Triage',
      icon: Apple,
      badge: 'New',
      badgeColor: 'bg-forest-100 text-forest-800',
    },
    {
      id: 'booking',
      label: 'Book Appointment',
      icon: CalendarDays,
      badge: upcomingCount > 0 ? `${upcomingCount}` : null,
      badgeColor: 'bg-sand-200 text-sand-800',
    },
    {
      id: 'analytics',
      label: 'Health & Weight Charts',
      icon: Activity,
      badge: null,
    },
    {
      id: 'lostfound',
      label: 'Collar Smart Tag',
      icon: QrCode,
      badge: 'Live',
      badgeColor: 'bg-sand-200 text-sand-800',
    },
    {
      id: 'sos',
      label: '24/7 Emergency ER',
      icon: AlertOctagon,
      badge: 'ER',
      badgeColor: 'bg-rose-100 text-rose-700',
    },
  ];

  return (
    <nav className="w-full bg-white/80 backdrop-blur-xs border-b border-sand-200 overflow-x-auto shadow-warm-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-1 sm:space-x-1.5 py-2.5 min-w-max">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold transition-all cursor-pointer select-none ${
                  isActive
                    ? 'bg-forest-700 text-white shadow-warm-xs'
                    : 'text-sand-600 hover:text-sand-900 hover:bg-sand-100/70'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-honey-300' : 'text-sand-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[10px] font-black px-1.5 py-0.2 rounded-md ${
                      isActive ? 'bg-white/20 text-white' : item.badgeColor
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
