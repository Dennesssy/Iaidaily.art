import { Sidebar } from "@/components/layout/Sidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { BrowseTimeline } from "@/components/feed/BrowseTimeline";
import { newsFeeds, userInterests } from "@/lib/browseData";
import { LogOut, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "wouter";
import { useAuthMe, useLogout } from "@/lib/api";

export default function Home() {
  const [, setLocation] = useLocation();
  const { data: authData, isLoading: authLoading, isError: authError } = useAuthMe();
  const logoutMutation = useLogout();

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

  const handleLogout = async () => {
    await logoutMutation.mutateAsync();
    setLocation("/login");
  };

  return (
    <div className="flex min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      <Sidebar />
      
      <main className="flex-1 flex flex-col min-w-0 border-r border-sidebar-border">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-xl border-b border-border p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10">
              <Compass className="size-5 text-primary" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg">Home</h1>
              <p className="text-xs text-muted-foreground">Browse feed & discover creators</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 ml-auto">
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
          {/* Info Section */}
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-4 border border-primary/20">
              <h2 className="font-display font-bold text-sm uppercase tracking-wide text-primary mb-2">Personalized Feed</h2>
              <p className="text-sm text-foreground">Based on your interests in {userInterests.slice(0, 3).join(', ')}, and more.</p>
            </div>

            {/* Your Interests */}
            <div className="space-y-3">
              <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">Your Interests</h3>
              <div className="flex flex-wrap gap-2">
                {userInterests.slice(0, 6).map((interest) => (
                  <span key={interest} className="px-3 py-1 rounded-full text-xs bg-card border border-border/50 text-foreground hover:border-primary/50 transition-colors cursor-pointer">
                    {interest}
                  </span>
                ))}
                <button className="px-3 py-1 rounded-full text-xs bg-primary/10 border border-primary/30 text-primary hover:bg-primary/20 transition-colors font-medium">
                  + Edit
                </button>
              </div>
            </div>
          </div>

          {/* Main Timeline */}
          <BrowseTimeline />
        </div>
      </main>

      {/* Right Sidebar - RSS Feeds & News */}
      <aside className="hidden lg:flex flex-col w-80 h-screen sticky top-0 border-l border-sidebar-border bg-sidebar/50 backdrop-blur-xl p-6 gap-6 overflow-y-auto no-scrollbar">
        
        {/* Subscribed Feeds */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">News Feeds</h3>
            <button 
              onClick={() => alert('Add new feed')}
              className="text-xs text-primary hover:text-primary/80 transition-colors font-medium cursor-pointer"
            >
              + Add
            </button>
          </div>

          <div className="space-y-3">
            {newsFeeds.map((feed) => (
              <div
                key={feed.id}
                className="p-3 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all cursor-pointer group"
              >
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{feed.icon}</span>
                  <h4 className="font-semibold text-sm group-hover:text-primary transition-colors">{feed.name}</h4>
                  {feed.active && (
                    <span className="ml-auto text-xs bg-green-500/20 text-green-600 px-2 py-0.5 rounded-full font-medium">Active</span>
                  )}
                </div>
                <div className="space-y-1">
                  {feed.sources.map((source) => (
                    <p key={source} className="text-xs text-muted-foreground hover:text-foreground transition-colors">{source}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        {/* Trending Topics */}
        <div className="space-y-4">
          <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">Trending Now</h3>
          <div className="space-y-2">
            {['#AIArt', '#DesignTrends', '#FutureOfCreativity', '#AIEthics'].map((trend) => (
              <div
                key={trend}
                className="p-3 rounded-lg border border-border bg-card/50 hover:bg-card hover:border-primary/30 transition-all cursor-pointer group"
              >
                <p className="text-sm font-semibold group-hover:text-primary transition-colors">{trend}</p>
                <p className="text-xs text-muted-foreground mt-1">1.2M posts</p>
              </div>
            ))}
          </div>
        </div>

        <div className="h-px bg-border" />

        {/* Tips */}
        <div className="p-4 rounded-lg bg-primary/5 border border-primary/20 space-y-2">
          <p className="text-xs font-semibold text-primary">💡 Pro Tip</p>
          <p className="text-xs text-muted-foreground">Follow creators and hashtags to personalize your feed even more.</p>
        </div>
      </aside>
    </div>
  );
}
