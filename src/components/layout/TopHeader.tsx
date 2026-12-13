import React, { useState, useRef, useEffect } from 'react';
import { Bell, ChevronDown, LogOut, Menu, User, Building2 } from 'lucide-react';
import type { TeacherProfile } from '../../types/dashboard';

interface TopHeaderProps {
  profile: TeacherProfile;
  onMenuClick: () => void;
  onLogout?: () => void;
}

export const TopHeader: React.FC<TopHeaderProps> = ({
  profile,
  onMenuClick,
  onLogout,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const initials = profile.name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-50 lg:hidden"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-slate-700">
          <Building2 className="hidden h-4 w-4 text-purple-600 sm:block" />
          <span className="truncate text-sm font-medium text-slate-800 sm:text-base">
            {profile.institutionName}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative" ref={notifRef}>
          <button
            type="button"
            onClick={() => setNotifOpen((prev) => !prev)}
            className="relative rounded-lg border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-50 hover:text-slate-900"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-purple-600" />
          </button>

          {notifOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <span className="text-xs font-semibold text-slate-900">
                  Notifications
                </span>
                <span className="rounded-full bg-purple-50 px-2 py-0.5 text-[11px] font-medium text-purple-700">
                  2 New
                </span>
              </div>
              <div className="mt-2 space-y-2 text-xs">
                <div className="rounded-lg bg-slate-50 p-2.5">
                  <p className="font-medium text-slate-800">
                    PUT Schedule Published
                  </p>
                  <p className="mt-0.5 text-slate-500">
                    Submit remaining draft papers before Friday.
                  </p>
                </div>
                <div className="rounded-lg p-2.5 hover:bg-slate-50">
                  <p className="font-medium text-slate-800">
                    Format A &amp; B Verified
                  </p>
                  <p className="mt-0.5 text-slate-500">
                    Institution paper templates updated automatically.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex items-center gap-2.5 rounded-lg border border-slate-200 py-1.5 pr-2.5 pl-2 text-left transition-colors hover:bg-slate-50"
          >
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-purple-100 text-xs font-semibold text-purple-700">
              {initials}
            </div>
            <div className="hidden md:block">
              <p className="text-xs font-semibold text-slate-800">
                {profile.name}
              </p>
              <p className="text-[11px] text-slate-500">{profile.designation}</p>
            </div>
            <ChevronDown className="h-4 w-4 text-slate-400" />
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white py-1.5 shadow-sm">
              <div className="border-b border-slate-100 px-3.5 py-2.5">
                <p className="text-xs font-semibold text-slate-900">
                  {profile.name}
                </p>
                <p className="mt-0.5 truncate text-[11px] text-slate-500">
                  {profile.department}
                </p>
              </div>

              <button
                type="button"
                onClick={() => setDropdownOpen(false)}
                className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
              >
                <User className="h-3.5 w-3.5 text-slate-400" />
                My Profile
              </button>

              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  onLogout?.();
                }}
                className="flex w-full items-center gap-2.5 px-3.5 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
