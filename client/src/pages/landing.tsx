import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { ArrowRight, Sparkles, BarChart3, Share2, Zap, Users, Image as ImageIcon } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary/30 overflow-hidden">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-display font-bold text-lg">CreativeHub</h1>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="outline" className="rounded-lg border-border">
                Sign In
              </Button>
            </Link>
            <Link href="/signup">
              <Button className="rounded-lg bg-primary hover:bg-primary/90">
                Get Started →
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative max-w-7xl mx-auto px-6 py-20 md:py-32 space-y-10">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
          <div className="absolute bottom-40 left-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl opacity-30" />
        </div>

        <div className="space-y-6 text-center max-w-3xl mx-auto">
          <div className="inline-block px-4 py-2 rounded-full bg-primary/10 border border-primary/30 text-sm font-medium text-primary">
            ✨ AI-Powered Creative Platform
          </div>
          
          <h2 className="font-display font-bold text-5xl md:text-6xl leading-tight">
            Create Stunning Content with AI
          </h2>
          
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Generate images with DALL-E 3, Midjourney, and more. Create videos with Sora. Share, monetize, and grow your creative empire.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
            <Link href="/signup">
              <Button size="lg" className="rounded-lg gap-2 bg-primary hover:bg-primary/90 h-12 px-8 text-base">
                Start Creating Now
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Button size="lg" variant="outline" className="rounded-lg h-12 px-8 text-base border-border">
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mt-16">
          <div className="tactile-card p-8 space-y-4 overflow-hidden">
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-lg bg-gradient-to-br from-primary/20 to-blue-600/20 border border-primary/20 flex items-center justify-center"
                >
                  <ImageIcon className="w-8 h-8 text-primary/50" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <h3 className="font-display font-bold text-3xl md:text-4xl">Powerful Features</h3>
          <p className="text-muted-foreground text-lg">Everything you need to create and monetize</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: Zap,
              title: "Multi-Model AI Generation",
              description: "Access DALL-E 3, Midjourney v6, Stable Diffusion XL, ControlNet, and CLIP Guided for unlimited creative possibilities."
            },
            {
              icon: Users,
              title: "Business Mode & AI Agents",
              description: "Set up AI agents for automated content creation, scheduling, and team collaboration."
            },
            {
              icon: BarChart3,
              title: "Advanced Analytics",
              description: "Track engagement, reach, and performance metrics in real-time with detailed insights."
            },
            {
              icon: Share2,
              title: "Seamless Sharing",
              description: "Share directly to Twitter, Instagram, email, and more with built-in distribution."
            },
            {
              icon: ImageIcon,
              title: "Image Studio",
              description: "Professional editing tools, filters, and effects to perfect your creations."
            },
            {
              icon: Sparkles,
              title: "Sora Video Generation",
              description: "Create stunning video content powered by OpenAI's Sora technology."
            }
          ].map((feature, i) => (
            <div key={i} className="tactile-card p-6 space-y-4 hover:shadow-lg transition-all">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h4 className="font-display font-bold text-lg">{feature.title}</h4>
              <p className="text-muted-foreground text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Browse & Discovery */}
      <section className="max-w-7xl mx-auto px-6 py-20 space-y-12">
        <div className="tactile-card p-8 space-y-6">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-2xl md:text-3xl">Discover & Curate</h3>
            <p className="text-muted-foreground">Browse personalized content feeds, trending topics, and news from across the creative community</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Design', 'Technology', 'Art', 'Animation'].map((cat) => (
              <div key={cat} className="p-4 rounded-lg bg-secondary/50 border border-border text-center text-sm font-medium hover:border-primary/50 transition-colors">
                {cat}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="tactile-card p-8 md:p-12 space-y-6 text-center bg-gradient-to-r from-primary/10 to-blue-600/10">
          <h3 className="font-display font-bold text-3xl md:text-4xl">Ready to Create?</h3>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of creators using AI to bring their visions to life. Start for free today.
          </p>
          <Link href="/signup">
            <Button size="lg" className="rounded-lg gap-2 bg-primary hover:bg-primary/90 h-12 px-8 text-base">
              Sign Up Free
              <ArrowRight className="w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="space-y-4">
              <h4 className="font-display font-bold">CreativeHub</h4>
              <p className="text-sm text-muted-foreground">AI-powered creative tools for modern creators.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Product</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Features</a></li>
                <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
                <li><a href="#" className="hover:text-primary transition">Docs</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Company</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">About</a></li>
                <li><a href="#" className="hover:text-primary transition">Blog</a></li>
                <li><a href="#" className="hover:text-primary transition">Contact</a></li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Legal</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-primary transition">Privacy</a></li>
                <li><a href="#" className="hover:text-primary transition">Terms</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
            <p>&copy; 2025 CreativeHub. All rights reserved.</p>
            <div className="flex gap-4 mt-4 md:mt-0">
              <a href="#" className="hover:text-primary transition">Twitter</a>
              <a href="#" className="hover:text-primary transition">Discord</a>
              <a href="#" className="hover:text-primary transition">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
