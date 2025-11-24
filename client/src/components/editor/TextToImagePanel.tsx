import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { stylePresets, editingTools } from '@/lib/editorData';
import { Wand2, Download, RefreshCw } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';

interface TextToImagePanelProps {
  prompt: string;
  onPromptChange: (prompt: string) => void;
  isGenerating: boolean;
  onGenerate: () => void;
  generatedImage?: string;
}

export function TextToImagePanel({
  prompt,
  onPromptChange,
  isGenerating,
  onGenerate,
  generatedImage
}: TextToImagePanelProps) {
  const [aspectRatio, setAspectRatio] = useState('1:1');
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);

  const aspectRatios = [
    { label: '1:1', value: '1:1' },
    { label: '16:9', value: '16:9' },
    { label: '9:16', value: '9:16' },
    { label: '3:2', value: '3:2' },
    { label: '2:3', value: '2:3' },
  ];

  const handleStyleSelect = (style: any) => {
    const newPrompt = prompt ? `${prompt}, ${style.prompt}` : style.prompt;
    onPromptChange(newPrompt);
    setSelectedStyle(style.name);
  };

  return (
    <div className="space-y-6">
      {/* Prompt Input */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Describe your image</label>
        <Textarea
          placeholder="A surreal landscape with floating islands, bioluminescent creatures, ethereal lighting, cinematic composition..."
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          className="bg-secondary/50 border-border resize-none min-h-[120px] focus-visible:ring-1 focus-visible:ring-primary/50"
          disabled={isGenerating}
        />
        <p className="text-xs text-muted-foreground">Be descriptive and detailed for better results</p>
      </div>

      {/* Style Presets */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Quick Styles</label>
        <div className="grid grid-cols-2 gap-2">
          {stylePresets.map((style) => (
            <button
              key={style.name}
              onClick={() => handleStyleSelect(style)}
              className={cn(
                'p-3 rounded-lg border text-sm font-medium transition-all text-left',
                selectedStyle === style.name
                  ? 'bg-primary/10 border-primary text-primary'
                  : 'bg-card border-border text-muted-foreground hover:border-primary/50 hover:text-foreground'
              )}
            >
              {style.name}
            </button>
          ))}
        </div>
      </div>

      {/* Aspect Ratio */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Aspect Ratio</label>
        <div className="grid grid-cols-5 gap-2">
          {aspectRatios.map((ratio) => (
            <button
              key={ratio.value}
              onClick={() => setAspectRatio(ratio.value)}
              className={cn(
                'p-2 rounded-lg border text-xs font-medium transition-all',
                aspectRatio === ratio.value
                  ? 'bg-primary text-white border-primary'
                  : 'bg-card border-border text-muted-foreground hover:border-primary/50'
              )}
            >
              {ratio.label}
            </button>
          ))}
        </div>
      </div>

      {/* Advanced Options */}
      <div className="space-y-3">
        <label className="text-sm font-semibold text-foreground">Advanced Options</label>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-xs text-muted-foreground block mb-1">Steps (Quality)</label>
            <Input
              type="number"
              min="10"
              max="100"
              defaultValue="50"
              className="bg-secondary/50 border-border h-9"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground block mb-1">Guidance Scale</label>
            <Input
              type="number"
              min="1"
              max="20"
              step="0.5"
              defaultValue="7.5"
              className="bg-secondary/50 border-border h-9"
            />
          </div>
        </div>
      </div>

      {/* Generate Button */}
      <Button
        onClick={onGenerate}
        disabled={isGenerating || !prompt.trim()}
        className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white font-semibold shadow-[0_0_20px_rgba(0,150,255,0.3)] transition-all hover:shadow-[0_0_30px_rgba(0,150,255,0.5)]"
      >
        {isGenerating ? (
          <>
            <RefreshCw className="size-4 mr-2 animate-spin" />
            Generating...
          </>
        ) : (
          <>
            <Wand2 className="size-4 mr-2" />
            Generate Image
          </>
        )}
      </Button>

      {/* Generated Image Preview */}
      {generatedImage && (
        <div className="space-y-3">
          <label className="text-sm font-semibold text-foreground">Preview</label>
          <div className="relative rounded-xl overflow-hidden border border-border bg-secondary/30 group">
            <img
              src={generatedImage}
              alt="Generated"
              className="w-full h-auto object-cover"
            />
            <div className="absolute top-0 right-0 p-2 opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
              <Button
                size="icon"
                className="bg-black/60 hover:bg-black/80 text-white border-none rounded-lg h-9 w-9"
                onClick={() => alert('Image downloaded!')}
              >
                <Download className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
