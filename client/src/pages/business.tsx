import { useState } from 'react';
import { ArrowLeft, BarChart3 } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AgentManager } from '@/components/business/AgentManager';
import { PostScheduler } from '@/components/business/PostScheduler';
import { InquiryInbox } from '@/components/business/InquiryInbox';
import { PromptInstructor } from '@/components/business/PromptInstructor';
import { businessStats } from '@/lib/businessData';

export default function BusinessDashboard() {
  const [activeTab, setActiveTab] = useState('agents');

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border p-4">
        <div className="flex items-center justify-between">
          <Link href="/">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="size-5" />
              <span className="text-sm font-medium">Back</span>
            </button>
          </Link>

          <h1 className="font-display font-bold text-2xl">Business Dashboard</h1>

          <Button 
            size="sm" 
            variant="outline" 
            className="border-border hover:bg-secondary"
            onClick={() => alert('Business settings opened')}
          >
            Settings
          </Button>
        </div>
      </header>

      {/* Stats Bar */}
      <div className="border-b border-border bg-card/50 p-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 max-w-7xl mx-auto">
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Followers</p>
            <p className="text-lg font-bold">{businessStats.totalFollowers}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Engagement</p>
            <p className="text-lg font-bold">{businessStats.engagement}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Posts</p>
            <p className="text-lg font-bold">{businessStats.postsThisMonth}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">This Week</p>
            <p className="text-lg font-bold">{businessStats.reachThisWeek}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Agents</p>
            <p className="text-lg font-bold">{businessStats.agentsActive}</p>
          </div>
          <div className="space-y-1">
            <p className="text-xs text-muted-foreground uppercase tracking-wide">Avg Reply</p>
            <p className="text-lg font-bold">{businessStats.replyAvgTime}</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-6 max-w-7xl mx-auto w-full">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-card border border-border rounded-xl h-auto p-1">
            <TabsTrigger 
              value="agents"
              className="rounded-lg py-2 data-[state=active]:bg-primary data-[state=active]:text-white text-xs sm:text-sm"
            >
              AI Agents
            </TabsTrigger>
            <TabsTrigger 
              value="scheduler"
              className="rounded-lg py-2 data-[state=active]:bg-primary data-[state=active]:text-white text-xs sm:text-sm"
            >
              Schedule
            </TabsTrigger>
            <TabsTrigger 
              value="inquiries"
              className="rounded-lg py-2 data-[state=active]:bg-primary data-[state=active]:text-white text-xs sm:text-sm"
            >
              Inquiries
            </TabsTrigger>
            <TabsTrigger 
              value="prompts"
              className="rounded-lg py-2 data-[state=active]:bg-primary data-[state=active]:text-white text-xs sm:text-sm"
            >
              Prompts
            </TabsTrigger>
          </TabsList>

          <div className="mt-6">
            <TabsContent value="agents" className="mt-0">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <AgentManager />
              </div>
            </TabsContent>

            <TabsContent value="scheduler" className="mt-0">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <PostScheduler />
              </div>
            </TabsContent>

            <TabsContent value="inquiries" className="mt-0">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <InquiryInbox />
              </div>
            </TabsContent>

            <TabsContent value="prompts" className="mt-0">
              <div className="bg-card rounded-2xl p-6 border border-border">
                <PromptInstructor />
              </div>
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
