import { Link, Outlet, useLocation } from "react-router-dom"
import { cn } from "@/lib/utils"
import { LayoutDashboard, Users, Briefcase, PlusCircle, Settings, LogOut } from "lucide-react"

interface SidebarItem {
    name: string
    href: string
    icon: React.ComponentType<{ className?: string }>
}

const managerNav: SidebarItem[] = [
    { name: "Dashboard", href: "/manager", icon: LayoutDashboard },
    { name: "Post Job", href: "/manager/post", icon: PlusCircle },
    { name: "Matches", href: "/manager/matches", icon: Users },
]

const employeeNav: SidebarItem[] = [
    { name: "Dashboard", href: "/employee", icon: LayoutDashboard },
    { name: "Find Jobs", href: "/employee/jobs", icon: Briefcase },
    { name: "Profile", href: "/employee/profile", icon: Settings },
]

export default function DashboardLayout({ role }: { role: "manager" | "employee" }) {
    const location = useLocation()
    const navItems = role === "manager" ? managerNav : employeeNav

    return (
        <div className="flex min-h-screen bg-muted/20">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r hidden md:flex flex-col sticky top-0 h-screen">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-bold tracking-tight flex items-center gap-2">
                        <div className="w-8 h-8 rounded bg-primary text-primary-foreground flex items-center justify-center font-black">AI</div>
                        Matcher
                    </h2>
                    <span className="text-xs text-muted-foreground capitalize mt-1 block">{role} Portal</span>
                </div>
                <nav className="flex-1 p-4 space-y-2">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            to={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-2 rounded-md transition-colors text-sm font-medium",
                                location.pathname === item.href || location.pathname.startsWith(item.href + '/')
                                    ? "bg-primary text-primary-foreground shadow-sm"
                                    : "hover:bg-accent hover:text-accent-foreground text-muted-foreground"
                            )}
                        >
                            <item.icon className="w-4 h-4" />
                            {item.name}
                        </Link>
                    ))}
                </nav>
                <div className="p-4 border-t">
                    <Link to="/" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-md transition-colors">
                        <LogOut className="w-4 h-4" />
                        Switch Role / Logout
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-auto">
                <Outlet />
            </main>
        </div>
    )
}
