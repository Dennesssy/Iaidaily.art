import { Search, Bell, MessageCircle, Mic, Send, CornerDownLeft, MapPin, BarChart2, Calendar, Clock, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { activities, stories } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function RightSidebar() {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      alert('Please describe a scene to generate!');
      return;
    }
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setGenerated(true);
      setPrompt('');
      setTimeout(() => setGenerated(false), 3000);
    }, 2000);
  };

  return (
    <aside className="hidden lg:flex flex-col w-80 h-screen sticky top-0 border-l border-sidebar-border bg-sidebar/50 backdrop-blur-xl p-6 gap-6 overflow-y-auto no-scrollbar">
      
      {/* Composer */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-lg">Composer</h3>
          <span className="text-xs text-muted-foreground bg-sidebar-accent px-2 py-1 rounded-full">Beta</span>
        </div>
        
        <div className="bg-card rounded-2xl p-4 border border-border shadow-sm space-y-3">
           <div className="flex items-center gap-2 mb-2">
             <div className={cn(
               "size-2 rounded-full animate-pulse",
               isGenerating ? "bg-yellow-500" : generated ? "bg-green-500" : "bg-green-500"
             )} />
             <span className="text-xs font-medium text-muted-foreground">
               {isGenerating ? 'Generating...' : generated ? 'Generated!' : 'AI Assistant Ready'}
             </span>
           </div>
           <Textarea 
            placeholder="Describe a scene to generate..." 
            className="bg-secondary/50 border-none resize-none min-h-[80px] text-sm focus-visible:ring-1 focus-visible:ring-primary/50"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isGenerating}
           />
           <div className="flex items-center justify-between">
             <div className="flex gap-1">
               <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:text-primary" onClick={() => alert('Mic Recording...')}><Mic className="size-4" /></Button>
               <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:text-primary" onClick={() => alert('Location Added!')}><MapPin className="size-4" /></Button>
             </div>
             <Button 
               size="sm" 
               className="h-8 rounded-lg px-3 bg-primary hover:bg-primary/90 text-white shadow-[0_0_15px_rgba(255,75,110,0.3)]"
               onClick={handleGenerate}
               disabled={isGenerating}
             >
               {isGenerating ? 'Creating...' : 'Generate'} {!isGenerating && <CornerDownLeft className="size-3 ml-2" />}
             </Button>
           </div>
        </div>
        
        <div className="flex flex-col gap-2">
          <Button 
            variant="outline" 
            className="w-full justify-between font-normal text-muted-foreground hover:text-foreground border-border bg-transparent"
            onClick={() => alert('People picker opened')}
          >
            Tag People <span className="text-xs opacity-50">Optional</span>
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-between font-normal text-muted-foreground hover:text-foreground border-border bg-transparent"
            onClick={() => alert('Location picker opened')}
          >
             Add Location <span className="text-xs opacity-50">Optional</span>
          </Button>
        </div>
      </div>

      <div className="h-px bg-border w-full" />

      {/* Stories / Trending */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
           <h3 className="font-display font-bold text-sm tracking-wide uppercase text-muted-foreground">Recent Activity</h3>
        </div>
        
        <div className="space-y-4">
          {activities.map((activity) => (
            <div 
              key={activity.id} 
              className="flex items-start gap-3 group cursor-pointer p-2 rounded-lg hover:bg-sidebar-accent/50 transition-colors"
              onClick={() => alert(`Navigating to ${activity.user}'s profile`)}
            >
              <img 
                src={activity.avatar} 
                alt={activity.user} 
                className="size-9 rounded-full object-cover ring-2 ring-transparent group-hover:ring-primary/50 transition-all"
              />
              <div className="flex-1 min-w-0 pt-0.5">
                <p className="text-sm leading-snug">
                  <span className="font-semibold hover:text-primary transition-colors">{activity.user}</span>
                  <span className="text-muted-foreground"> {activity.action}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                  <Clock className="size-3" /> {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Preview */}
      <div className="bg-card rounded-2xl p-4 border border-border space-y-4 relative overflow-hidden cursor-pointer hover:border-primary/30 transition-all group">
         <div className="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity">
           <BarChart2 className="size-24" />
         </div>
         <div onClick={() => alert('Analytics page opened')}>
           <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground mb-1">Engagement</h3>
           <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold">24.5k</span>
              <span className="text-xs text-green-500 font-medium">+12%</span>
           </div>
         </div>
         
         <div className="h-16 flex items-end justify-between gap-1 pt-2">
            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
              <div 
                key={i} 
                className="w-full bg-primary/20 hover:bg-primary/80 transition-colors rounded-t-sm cursor-pointer"
                style={{ height: `${h}%` }}
              />
            ))}
         </div>
      </div>

      <div className="mt-auto flex gap-2">
         <Button 
           className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white font-medium shadow-[0_0_20px_rgba(255,75,110,0.4)] transition-all hover:shadow-[0_0_30px_rgba(255,75,110,0.5)]"
           onClick={() => alert('Post published! 🚀')}
         >
           Post Now
         </Button>
         <Button 
           variant="secondary" 
           className="flex-1 rounded-xl bg-secondary hover:bg-secondary/80 transition-all"
           onClick={() => alert('Schedule dialog opened')}
         >
           Schedule
         </Button>
      </div>

    </aside>
  );
}