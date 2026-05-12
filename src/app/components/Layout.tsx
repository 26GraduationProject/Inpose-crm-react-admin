import { Outlet, Link, useLocation } from "react-router";
import { LayoutDashboard, Target, Settings, Database, TestTube, Megaphone, Bell, Search, User } from "lucide-react";

export function Layout() {
  const location = useLocation();

  const menuItems = [
    { path: "/", label: "Overview", icon: LayoutDashboard },
    { path: "/segments", label: "AI Segments", icon: Target },
    { path: "/models", label: "Models", icon: Database },
    { path: "/test-lab", label: "Test Lab", icon: TestTube },
    { path: "/campaigns", label: "Campaigns", icon: Megaphone },
    { path: "/settings", label: "Settings", icon: Settings },
  ];

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  return (
    <div className="flex h-screen overflow-hidden" style={{ backgroundColor: '#F4F7FA' }}>
      {/* Sidebar */}
      <aside className="w-64 flex-shrink-0" style={{ backgroundColor: '#101828' }}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b" style={{ borderColor: '#182230' }}>
            <h1 className="text-white text-xl font-semibold">AI Segment CRM</h1>
            <p className="text-gray-400 text-sm mt-1">Admin Console</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg transition-colors"
                  style={{
                    backgroundColor: active ? '#182230' : 'transparent',
                    color: active ? '#FFFFFF' : '#9CA3AF',
                  }}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b px-8 py-4 flex items-center justify-between" style={{ borderColor: '#E4E7EC' }}>
          <div className="flex items-center gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search segments..."
                className="w-full pl-10 pr-4 py-2 rounded-lg border bg-white"
                style={{ borderColor: '#E4E7EC', color: '#101828' }}
              />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg hover:bg-gray-100 relative">
              <Bell className="w-5 h-5" style={{ color: '#667085' }} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: '#F04438' }}></span>
            </button>
            <div className="flex items-center gap-3 pl-4 border-l" style={{ borderColor: '#E4E7EC' }}>
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#465FFF' }}>
                <User className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-sm font-medium" style={{ color: '#101828' }}>김PM</div>
                <div className="text-xs" style={{ color: '#667085' }}>Operator</div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
