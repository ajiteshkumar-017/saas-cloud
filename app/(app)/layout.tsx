"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  LogOutIcon,
  MenuIcon,
  LayoutDashboardIcon,
  Share2Icon,
  UploadIcon,
  ImageIcon,
} from "lucide-react";

const sidebarItems = [
  { href: "/home", icon: LayoutDashboardIcon, label: "Home Page" },
  { href: "/social-share", icon: Share2Icon, label: "Social Share" },
  { href: "/video-upload", icon: UploadIcon, label: "Video Upload" },
];

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { signOut } = useClerk();
  const { user } = useUser();

  const handleLogoClick = () => {
    router.push("/");
  };

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <div className="relative lg:flex lg:h-screen">
  {/* Mobile overlay */}
  {sidebarOpen && (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
      onClick={() => setSidebarOpen(false)}
    ></div>
  )}

  {/* Sidebar */}
  <aside
    className={`fixed top-0 left-0 z-30 h-full w-64 bg-gray-100 transform transition-transform duration-300 ease-in-out lg:relative lg:translate-x-0 ${
      sidebarOpen ? 'translate-x-0' : '-translate-x-full'
    }`}
  >
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-center py-6 border-b border-gray-300">
        <ImageIcon className="w-10 h-10 text-blue-600" />
      </div>
      
      <nav className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {sidebarItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  pathname === item.href
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 hover:bg-gray-200'
                }`}
                onClick={() => setSidebarOpen(false)}
              >
                <item.icon className="w-6 h-6" />
                <span className="font-medium">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {user && (
        <div className="p-4 border-t border-gray-300">
          <button
            onClick={handleSignOut}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 border-2 border-red-500 text-red-500 rounded-lg hover:bg-red-50 transition-colors font-medium"
          >
            <LogOutIcon className="h-5 w-5" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  </aside>

  {/* Main content */}
  <div className="flex-1 flex flex-col min-h-screen lg:h-screen overflow-hidden">
    {/* Navbar */}
    <header className="bg-gray-100 border-b border-gray-300 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-200 transition-colors"
          >
            <MenuIcon className="w-6 h-6 text-gray-700" />
          </button>

          {/* Logo */}
          <div className="flex-1 lg:flex-initial">
            <Link href="/" onClick={handleLogoClick}>
              <div className="text-2xl font-bold tracking-tight text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                Cloudinary Showcase
              </div>
            </Link>
          </div>

          {/* User info */}
          {user && (
            <div className="flex items-center gap-4">
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-blue-500">
                <img
                  src={user.imageUrl}
                  alt={user.username || user.emailAddresses[0].emailAddress}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="hidden sm:block text-sm font-medium text-gray-700 truncate max-w-xs lg:max-w-md">
                {user.username || user.emailAddresses[0].emailAddress}
              </span>
              <button
                onClick={handleSignOut}
                className="p-2 rounded-full hover:bg-gray-200 transition-colors"
              >
                <LogOutIcon className="h-6 w-6 text-gray-700" />
              </button>
            </div>
          )}
        </div>
      </div>
    </header>

    {/* Page content */}
    <main className="flex-1 overflow-y-auto bg-white">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </div>
    </main>
  </div>
</div>
  );
}