import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Sparkles, Download, Share2 } from 'lucide-react';
import { mockTemplates } from '../data/mock';

const MemeGenerator = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(mockTemplates[0]);
  const [memeTitle, setMemeTitle] = useState('');
  const [memeText, setMemeText] = useState('');
  const [tags, setTags] = useState('');

  const handleGenerate = () => {
    if (!memeTitle || !memeText) {
      alert('Please fill in both title and text!');
      return;
    }
    
    // Mock generation - in real app this would create the meme
    alert('Meme generated! (This is mock functionality)');
  };

  const handleDownload = () => {
    alert('Download started! (This is mock functionality)');
  };

  const handleShare = () => {
    alert('Meme shared! (This is mock functionality)');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <Card className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
        <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
          <CardTitle className="flex items-center space-x-2 text-slate-800">
            <Sparkles className="w-6 h-6 text-amber-500" />
            <span>Crypto Meme Generator</span>
          </CardTitle>
        </CardHeader>
        
        <CardContent className="p-6">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Left side - Meme Preview */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-slate-800 mb-4">Preview</h3>
              
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-6 text-center">
                <div className="mb-4">
                  <h4 className="text-xl font-bold text-slate-800 mb-2">
                    {memeTitle || 'Your Meme Title'}
                  </h4>
                  <img 
                    src={selectedTemplate.character} 
                    alt="Meme character"
                    className="w-32 h-32 mx-auto object-contain filter drop-shadow-md"
                  />
                  <p className="text-slate-700 font-medium mt-4">
                    {memeText || 'Your meme text will appear here...'}
                  </p>
                </div>
                
                {tags && (
                  <div className="flex flex-wrap gap-2 justify-center">
                    {tags.split(',').map((tag, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        #{tag.trim()}
                      </Badge>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex space-x-2">
                <Button 
                  onClick={handleDownload}
                  className="flex-1 bg-slate-800 hover:bg-slate-700 text-white"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
                <Button 
                  onClick={handleShare}
                  variant="outline"
                  className="flex-1 border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
            </div>

            {/* Right side - Controls */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Choose Template
                </label>
                <Select 
                  value={selectedTemplate.id.toString()} 
                  onValueChange={(value) => {
                    const template = mockTemplates.find(t => t.id.toString() === value);
                    setSelectedTemplate(template);
                  }}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {mockTemplates.map((template) => (
                      <SelectItem key={template.id} value={template.id.toString()}>
                        <div>
                          <div className="font-medium">{template.name}</div>
                          <div className="text-xs text-slate-500">{template.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <p className="text-xs text-slate-500 mt-1">
                  Used {selectedTemplate.uses.toLocaleString()} times
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Meme Title
                </label>
                <Input
                  value={memeTitle}
                  onChange={(e) => setMemeTitle(e.target.value)}
                  placeholder="Enter your meme title..."
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Meme Text
                </label>
                <Textarea
                  value={memeText}
                  onChange={(e) => setMemeText(e.target.value)}
                  placeholder="Enter your meme text..."
                  className="w-full h-24 resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">
                  Tags (comma separated)
                </label>
                <Input
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="btc, moon, hodl, diamond"
                  className="w-full"
                />
              </div>

              <Button 
                onClick={handleGenerate}
                className="w-full bg-gradient-to-r from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 text-white font-medium py-3"
              >
                <Sparkles className="w-4 h-4 mr-2" />
                Generate Meme
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MemeGenerator;