import { promptTemplates } from '@/lib/businessData';
import { Zap, Copy, Plus, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { cn } from '@/lib/utils';

export function PromptInstructor() {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(promptTemplates[0]);
  const [variables, setVariables] = useState<Record<string, string>>({});
  const [generatedPrompt, setGeneratedPrompt] = useState('');

  const handleVariableChange = (variable: string, value: string) => {
    setVariables(prev => ({ ...prev, [variable]: value }));
  };

  const generatePrompt = () => {
    let prompt = selectedTemplate.template;
    Object.entries(variables).forEach(([key, value]) => {
      prompt = prompt.replace(`{${key}}`, value);
    });
    setGeneratedPrompt(prompt);
  };

  const allVariablesFilled = selectedTemplate.variables.every((v: string) => variables[v]);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-sm uppercase tracking-wide text-muted-foreground">
          Prompt Instructor
        </h3>
        <span className="text-xs text-muted-foreground bg-muted/50 px-2 py-1 rounded-full">{promptTemplates.length} Templates</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Templates */}
        <div className="space-y-3">
          <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Available Templates</label>
          <div className="space-y-2 max-h-80 overflow-y-auto no-scrollbar">
            {promptTemplates.map((template) => (
              <button
                key={template.id}
                onClick={() => { setSelectedTemplate(template); setVariables({}); setGeneratedPrompt(''); }}
                className={cn(
                  'w-full p-3 rounded-lg border text-left transition-all',
                  selectedTemplate.id === template.id
                    ? 'bg-primary/10 border-primary'
                    : 'bg-card border-border hover:border-primary/30'
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-sm">{template.title}</p>
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-2">{template.template}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs bg-secondary px-1.5 py-0.5 rounded text-muted-foreground">{template.category}</span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Zap className="size-3" /> {template.popularity}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Variables & Generator */}
        <div className="space-y-4">
          {/* Template Info */}
          <div className="p-4 rounded-lg bg-secondary/30 border border-border">
            <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase">Template Description</p>
            <p className="text-sm text-foreground">{selectedTemplate.template}</p>
            <p className="text-xs text-muted-foreground mt-3 italic">Example: "{selectedTemplate.example}"</p>
          </div>

          {/* Variables */}
          {selectedTemplate.variables.length > 0 && (
            <div className="space-y-3">
              <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">Fill in Variables</label>
              <div className="space-y-2">
                {selectedTemplate.variables.map((variable: string) => (
                  <div key={variable}>
                    <label className="text-xs text-muted-foreground block mb-1">{variable}</label>
                    <Input
                      placeholder={`Enter ${variable}...`}
                      value={variables[variable] || ''}
                      onChange={(e) => handleVariableChange(variable, e.target.value)}
                      className="bg-secondary/50 border-border h-9 text-sm"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Generate Button */}
          <Button
            onClick={generatePrompt}
            disabled={!allVariablesFilled}
            className="w-full h-9 rounded-lg bg-primary hover:bg-primary/90 text-white font-medium text-sm"
          >
            <BookOpen className="size-4 mr-2" />
            Generate Prompt
          </Button>

          {/* Generated Prompt */}
          {generatedPrompt && (
            <div className="p-3 rounded-lg bg-card border border-border">
              <p className="text-xs font-semibold text-muted-foreground mb-2">Generated Prompt</p>
              <p className="text-sm text-foreground mb-3">{generatedPrompt}</p>
              <Button
                size="sm"
                variant="outline"
                className="w-full h-8 text-xs"
                onClick={() => alert('Prompt copied to clipboard!')}
              >
                <Copy className="size-3 mr-1" />
                Copy Prompt
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
