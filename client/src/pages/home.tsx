import { Sidebar } from "@/components/layout/Sidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { StoryRail } from "@/components/feed/StoryRail";
import { FeedGrid } from "@/components/feed/FeedGrid";
import { Carousel } from "@/components/feed/Carousel";
import { Search, SlidersHorizontal, LogOut } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuthMe, useLogout } from "@/lib/api";

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: authData, isLoading: authLoading, isError: authError } = useAuthMe();
  const logoutMutation = useLogout();
  const [activeTag, setActiveTag] = useState('For You');
  const tags = ['Following', 'For You', '#neon', '#cyberpunk', '#architecture', '#sora', '#design'];

  if (authLoading) return <div className="flex items-center justify-center min-h-screen">Loading...</div>;
  if (authError) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-muted-foreground">Please sign in to continue</p>
        <Link href="/login">
          <Button>Sign In</Button>
        </Link>
      </div>
    );
  }

  const handleTagClick = (tag: string) => {
    setActiveTag(tag);
    if (tag.startsWith('#')) {
      alert(`Filtering by ${tag}...`);
    }
  };

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      alert(`Searching for: ${(e.target as HTMLInputElement).value}`);
    }
  };

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    setLocation("/login");
  };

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
              onKeyDown={handleSearch}
            />
          </div>
          
          <div className="flex items-center gap-2 ml-auto">
            <Link href="/browse">
              <Button 
                variant="outline" 
                size="sm" 
                className="rounded-lg border-border hover:bg-secondary hover:text-foreground cursor-pointer"
              >
                <span className="text-xs font-medium">Browse</span>
              </Button>
            </Link>
            <Button 
              variant="ghost" 
              size="sm" 
              className="hidden sm:flex gap-2 text-muted-foreground hover:text-foreground cursor-pointer"
              onClick={() => alert('Profile clicked')}
              data-testid="button-profile"
            >
              <span className="text-xs font-medium">{authData?.user?.displayName || authData?.user?.username}</span>
            </Button>
            <Button 
              size="icon" 
              variant="outline" 
              className="rounded-xl border-border hover:bg-secondary hover:text-foreground cursor-pointer"
              onClick={handleLogout}
              data-testid="button-logout"
              title="Logout"
            >
               <LogOut className="size-4" />
            </Button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-8 no-scrollbar">
          {/* Status/Updates */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
               <div className="flex items-center gap-2 text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors" onClick={() => alert('Refreshing feed...')}>
                  <span className="size-2 bg-primary rounded-full animate-pulse"></span>
                  Updated 5 minutes ago
               </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
               {tags.map((tag, i) => (
                 <button 
                   key={tag}
                   onClick={() => handleTagClick(tag)}
                   className={`px-4 py-1.5 rounded-full text-xs font-medium border transition-all hover:scale-105 active:scale-95 ${activeTag === tag
                     ? 'bg-primary text-white border-primary shadow-[0_0_15px_rgba(255,75,110,0.4)]' 
                     : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'}`}
                 >
                   {tag}
                 </button>
               ))}
            </div>

            <StoryRail />
          </div>

          {/* Horizontal Carousel */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg">Trending Now</h2>
              <button 
                onClick={() => alert('View all trending')}
                className="text-sm text-primary hover:text-primary/80 transition-colors cursor-pointer font-medium"
              >
                View All →
              </button>
            </div>
            <Carousel />
          </div>

          {/* Main Feed */}
          <div>
             <div className="flex items-center justify-between mb-4">
               <h2 className="font-display font-bold text-xl">Lazy Vrid</h2>
               <button 
                 onClick={() => alert('Sort options opened')}
                 className="text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
               >
                 Sort
               </button>
             </div>
             <FeedGrid />
          </div>
        </div>
      </main>

      <RightSidebar />
    </div>
  );
}