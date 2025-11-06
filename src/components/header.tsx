'use client';

import { usePathname } from 'next/navigation';
import { SidebarTrigger } from './ui/sidebar';

const getPageTitle = (pathname: string) => {
  switch (pathname) {
    case '/dashboard':
      return 'Dashboard';
    case '/dashboard/monitoring':
      return 'Planetary Monitoring';
    case '/dashboard/insights':
      return 'AI Project Insights';
    case '/dashboard/simulator':
      return 'Intervention Simulator';
    case '/dashboard/analysis':
      return 'Celestial Data Analysis';
    case '/dashboard/classifier':
        return 'Waste Classifier';
    case '/dashboard/reports':
        return 'Community Reports';
    case '/dashboard/profile':
      return 'User Profile';
    case '/dashboard/admin':
      return 'Admin Gateway';
    case '/dashboard/mcp-server':
      return 'MCP Server';
    default:
      return 'NTT AI Centre';
  }
};

export default function Header() {
  const pathname = usePathname();
  const pageTitle = getPageTitle(pathname);

  return (
    <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-4 border-b border-border/20 bg-background/80 px-4 backdrop-blur-sm sm:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-lg font-semibold text-foreground md:text-xl font-headline">
        {pageTitle}
      </h1>
    </header>
  );
}
