import { Sidebar } from "@/components/layout/Sidebar";
import { RightSidebar } from "@/components/layout/RightSidebar";
import { BrowseTimeline } from "@/components/feed/BrowseTimeline";
import { newsFeeds, userInterests } from "@/lib/browseData";
import { Compass, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Browse() {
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
              <h1 className="font-display font-bold text-lg">Browse</h1>
              <p className="text-xs text-muted-foreground">Discover content curated for you</p>
            </div>
          </div>
          
          <Button 
            size="icon" 
            variant="outline" 
            className="rounded-lg border-border hover:bg-secondary"
            onClick={() => alert('Browse settings opened')}
          >
            <Settings className="size-4" />
          </Button>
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
          <h4 className="text-sm font-semibold">💡 Tips</h4>
          <ul className="text-xs text-muted-foreground space-y-1">
            <li>• Follow creators in your interests</li>
            <li>• Customize your feeds</li>
            <li>• Save posts to collections</li>
            <li>• Get daily digests</li>
          </ul>
        </div>
      </aside>
    </div>
  );
}
