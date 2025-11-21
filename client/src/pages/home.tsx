import { Sidebar } from "@/components/layout/Sidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { StoryRail } from "@/components/feed/StoryRail";
import { FeedGrid } from "@/components/feed/FeedGrid";
import { Search, SlidersHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 border-r border-sidebar-border">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border p-4 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input 
              placeholder="Search Instagram..." 
              className="pl-9 bg-secondary/50 border-transparent focus-visible:bg-background focus-visible:ring-1 focus-visible:ring-primary/50 transition-all rounded-xl h-10"
            />
          </div>
          
          <div className="flex items-center gap-2 ml-auto">
            <Button variant="ghost" size="sm" className="hidden sm:flex gap-2 text-muted-foreground hover:text-foreground">
              <span className="text-xs font-medium">Neal Post</span>
            </Button>
            <Button size="icon" variant="outline" className="rounded-xl border-border hover:bg-secondary hover:text-foreground">
               <SlidersHorizontal className="size-4" />
            </Button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8 no-scrollbar">
          {/* Status/Updates */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                  Updated 5 minutes ago
               </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
               {['Following', 'For You', '#neon', '#cyberpunk', '#architecture', '#sora', '#design'].map((tag, i) => (
                 <button 
                   key={tag}
                   className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all ${i === 1 
                     ? 'bg-primary text-white border-primary shadow-[0_0_15px_rgba(255,75,110,0.4)]' 
                     : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'}`}
                 >
                   {tag}
                 </button>
               ))}
            </div>

            <StoryRail />
          </div>

          {/* Main Feed */}
          <div>
             <div className="flex items-center justify-between mb-4">
               <h2 className="font-display font-bold text-xl">Lazy Vrid</h2>
             </div>
             <FeedGrid />
          </div>
        </div>
      </main>

      <RightSidebar />
    </div>
  );
}