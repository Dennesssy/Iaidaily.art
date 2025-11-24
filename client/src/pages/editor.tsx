import { useState } from 'react';
import { ArrowLeft, Copy, Settings } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ModelSelector } from '@/components/editor/ModelSelector';
import { TextToImagePanel } from '@/components/editor/TextToImagePanel';
import { ImageToImagePanel } from '@/components/editor/ImageToImagePanel';
import { PromptHistory } from '@/components/editor/PromptHistory';
import { cn } from '@/lib/utils';

export default function Editor() {
  const [mode, setMode] = useState<'text-to-image' | 'image-to-image'>('text-to-image');
  const [selectedModel, setSelectedModel] = useState('sora-2.0');
  const [prompt, setPrompt] = useState('');
  const [sourceImage, setSourceImage] = useState<string>();
  const [generatedImage, setGeneratedImage] = useState<string>();
  const [resultImage, setResultImage] = useState<string>();
  const [isGenerating, setIsGenerating] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(true);

  const handleGenerate = () => {
    if (!prompt.trim()) {
      alert('Please enter a prompt!');
      return;
    }

    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      if (mode === 'text-to-image') {
        setGeneratedImage('https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=800&auto=format&fit=crop&q=60');
        alert('Image generated successfully! 🎨');
      } else {
        setResultImage('https://images.unsplash.com/photo-1611339555312-e607c90352fd?w=800&auto=format&fit=crop&q=60');
        alert('Transformation complete! ✨');
      }
    }, 2000);
  };

  const capability = mode === 'text-to-image' ? 'text-to-image' : 'image-to-image';

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      {/* Sidebar - History & Models */}
      <aside className={cn(
        "hidden lg:flex flex-col w-80 h-screen sticky top-0 border-r border-border bg-sidebar/50 backdrop-blur-xl transition-all duration-300 overflow-y-auto",
        historyOpen ? "lg:flex" : "lg:hidden"
      )}>
        <div className="p-6 space-y-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h1 className="font-display font-bold text-xl">Studio</h1>
            <button 
              onClick={() => alert('Settings opened')}
              className="p-2 rounded-lg hover:bg-secondary transition-colors"
            >
              <Settings className="size-4" />
            </button>
          </div>

          {/* Model Selector */}
          <ModelSelector 
            selectedModel={selectedModel}
            onSelectModel={setSelectedModel}
            capability={capability}
          />

          <div className="h-px bg-border" />

          {/* Prompt History */}
          <PromptHistory 
            onSelectPrompt={setPrompt}
            onSelectModel={setSelectedModel}
          />
        </div>
      </aside>

      {/* Main Editor */}
      <main className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-xl border-b border-border p-4 flex items-center justify-between">
          <Link href="/">
            <button className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="size-5" />
              <span className="text-sm font-medium">Back to Feed</span>
            </button>
          </Link>

          <h2 className="font-display font-bold text-lg">Image Studio</h2>

          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              variant="outline" 
              className="border-border hover:bg-secondary"
              onClick={() => setHistoryOpen(!historyOpen)}
            >
              {historyOpen ? 'Hide' : 'Show'} History
            </Button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Mode Tabs */}
            <Tabs value={mode} onValueChange={(v) => setMode(v as any)} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-card border border-border rounded-xl h-auto p-1">
                <TabsTrigger 
                  value="text-to-image"
                  className="rounded-lg py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  Text to Image
                </TabsTrigger>
                <TabsTrigger 
                  value="image-to-image"
                  className="rounded-lg py-2 data-[state=active]:bg-primary data-[state=active]:text-white"
                >
                  Image to Image
                </TabsTrigger>
              </TabsList>

              <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Editor Panel */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="bg-card rounded-2xl p-6 border border-border">
                    <TabsContent value="text-to-image" className="mt-0">
                      <TextToImagePanel
                        prompt={prompt}
                        onPromptChange={setPrompt}
                        isGenerating={isGenerating}
                        onGenerate={handleGenerate}
                        generatedImage={generatedImage}
                      />
                    </TabsContent>

                    <TabsContent value="image-to-image" className="mt-0">
                      <ImageToImagePanel
                        sourceImage={sourceImage}
                        prompt={prompt}
                        onPromptChange={setPrompt}
                        onImageUpload={setSourceImage}
                        isGenerating={isGenerating}
                        onGenerate={handleGenerate}
                        resultImage={resultImage}
                      />
                    </TabsContent>
                  </div>
                </div>

                {/* Info Panel */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="bg-card rounded-2xl p-4 border border-border space-y-3">
                    <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
                      Current Model
                    </h3>
                    <div className="p-4 bg-primary/10 rounded-lg border border-primary/30">
                      <p className="font-semibold text-sm text-primary">
                        {selectedModel.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {mode === 'text-to-image' ? 'Text to Image Generation' : 'Image Enhancement & Editing'}
                      </p>
                    </div>
                  </div>

                  {/* Tips */}
                  <div className="bg-card rounded-2xl p-4 border border-border space-y-3">
                    <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
                      Tips & Tricks
                    </h3>
                    <ul className="space-y-2 text-xs text-muted-foreground">
                      <li>• Be specific with colors, style, and mood</li>
                      <li>• Use artistic styles for better results</li>
                      <li>• Reference famous artists or techniques</li>
                      <li>• Adjust strength for more control</li>
                      <li>• Save prompts you like for reuse</li>
                    </ul>
                  </div>

                  {/* Stats */}
                  <div className="bg-card rounded-2xl p-4 border border-border space-y-2">
                    <p className="text-xs text-muted-foreground">Generated Today</p>
                    <p className="text-2xl font-bold">12</p>
                    <p className="text-xs text-muted-foreground">24 more available</p>
                  </div>
                </div>
              </div>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
