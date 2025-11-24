import { Home, Compass, Activity, Bookmark, LayoutTemplate, PlusCircle, Settings, LogOut, Moon, Sun, Image as ImageIcon, Video, Film, Palette, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BusinessToggle } from "@/components/business/BusinessToggle";

export function Sidebar() {
  const [location] = useLocation();
  const [isBusinessMode, setIsBusinessMode] = useState(false);
  
  const navItems = [
    { icon: Home, label: "Feed", path: "/" },
    { icon: Compass, label: "Explore", path: "/explore" },
    { icon: Activity, label: "Activity", path: "/activity" },
    { icon: Bookmark, label: "Saved", path: "/saved" },
    { icon: LayoutTemplate, label: "Templates", path: "/templates" },
    { icon: Palette, label: "Studio", path: "/editor" },
  ];

  const businessItems = [
    { icon: Building2, label: "Business Hub", path: "/business" }
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen sticky top-0 border-r border-sidebar-border bg-sidebar/50 backdrop-blur-xl p-4 gap-6">
      <div className="flex items-center gap-3 px-2 py-2">
        <div className="size-10 rounded-xl bg-gradient-to-tr from-primary to-purple-600 flex items-center justify-center shadow-lg shadow-primary/20">
          <Film className="text-white size-6" />
        </div>
        <div>
          <h1 className="font-display font-bold text-xl tracking-tight">SoraStream</h1>
          <p className="text-xs text-muted-foreground">AI Creative Suite</p>
        </div>
      </div>

      <div className="px-2 py-4">
        <div className="flex items-center gap-3 mb-6 p-3 rounded-2xl bg-sidebar-accent/50 border border-sidebar-border">
          <img 
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=60&ixlib=rb-4.0.3" 
            alt="Profile" 
            className="size-10 rounded-full object-cover ring-2 ring-primary/20"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">Neal Post</p>
            <p className="text-xs text-muted-foreground truncate">@neal_post</p>
          </div>
        </div>

        {/* Business Mode Toggle */}
        <div className="mb-6">
          <BusinessToggle isBusinessMode={isBusinessMode} onToggle={setIsBusinessMode} />
        </div>

        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path}>
                <button
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                      : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                  )}
                >
                  <item.icon className={cn("size-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground")} />
                  {item.label}
                </button>
              </Link>
            );
          })}
          
          {/* Business Mode Items */}
          {isBusinessMode && (
            <>
              <div className="my-4 h-px bg-border" />
              {businessItems.map((item) => {
                const isActive = location === item.path;
                return (
                  <Link key={item.path} href={item.path}>
                    <button
                      className={cn(
                        "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 group",
                        isActive 
                          ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                          : "text-muted-foreground hover:bg-sidebar-accent hover:text-foreground"
                      )}
                    >
                      <item.icon className={cn("size-5", isActive ? "text-white" : "text-muted-foreground group-hover:text-foreground")} />
                      {item.label}
                    </button>
                  </Link>
                );
              })}
            </>
          )}
        </nav>
      </div>

      <div className="mt-auto px-2 space-y-4">
        <div className="space-y-2">
          <p className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Image Studio</p>
          <div className="grid grid-cols-4 gap-2 px-1">
             <Button variant="outline" size="icon" className="rounded-xl border-sidebar-border bg-transparent hover:bg-sidebar-accent hover:text-primary hover:border-primary/50 transition-all">
               <ImageIcon className="size-4" />
             </Button>
             <Button variant="outline" size="icon" className="rounded-xl border-sidebar-border bg-transparent hover:bg-sidebar-accent hover:text-primary hover:border-primary/50 transition-all">
               <Settings className="size-4" />
             </Button>
             <Button variant="outline" size="icon" className="rounded-xl border-sidebar-border bg-transparent hover:bg-sidebar-accent hover:text-primary hover:border-primary/50 transition-all">
               <Video className="size-4" />
             </Button>
             <Link href="/editor">
               <Button variant="outline" size="icon" className="rounded-xl border-primary bg-primary/10 text-primary shadow-[0_0_15px_rgba(255,75,110,0.3)]">
                 <PlusCircle className="size-4" />
               </Button>
             </Link>
          </div>
        </div>

        <div className="p-4 rounded-2xl border border-dashed border-sidebar-border bg-sidebar-accent/20 flex flex-col items-center justify-center text-center gap-2 hover:bg-sidebar-accent/40 transition-colors cursor-pointer group">
          <div className="size-10 rounded-full bg-sidebar-accent flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <PlusCircle className="size-5 text-muted-foreground group-hover:text-primary transition-colors" />
          </div>
          <div>
            <p className="text-sm font-medium">Drag & Drop Files</p>
            <p className="text-xs text-muted-foreground">or click to upload</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
