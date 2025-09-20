import React from 'react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Heart, MessageCircle, Share2 } from 'lucide-react';

const MemeCard = ({ meme, onLike, onComment, onShare }) => {
  const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'k';
    }
    return num.toString();
  };

  const getTimeAgo = (dateString) => {
    const now = new Date();
    const date = new Date(dateString);
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <Card className="w-full max-w-md mx-auto bg-white shadow-lg hover:shadow-xl transition-all duration-300 border-0 rounded-2xl overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center">
              <span className="text-sm font-semibold text-slate-700">
                {meme.author.charAt(0)}
              </span>
            </div>
            <div>
              <p className="font-semibold text-slate-800">{meme.author}</p>
              <p className="text-xs text-slate-500">{getTimeAgo(meme.created)}</p>
            </div>
          </div>
          <div className="flex gap-1">
            {meme.tags.map((tag, index) => (
              <Badge 
                key={index} 
                variant="secondary" 
                className="text-xs bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                #{tag}
              </Badge>
            ))}
          </div>
        </div>

        <h3 className="text-lg font-bold text-slate-800 mb-3">{meme.title}</h3>
        
        <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-center mb-3">
            <img 
              src={meme.character} 
              alt="Meme character"
              className="w-20 h-20 object-contain filter drop-shadow-sm"
            />
          </div>
          <p className="text-center text-slate-700 font-medium">{meme.text}</p>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <div className="flex items-center justify-between w-full">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onLike(meme.id)}
            className="flex items-center space-x-2 text-slate-600 hover:text-red-500 hover:bg-red-50 transition-colors"
          >
            <Heart className="w-4 h-4" />
            <span>{formatNumber(meme.likes)}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onComment(meme.id)}
            className="flex items-center space-x-2 text-slate-600 hover:text-blue-500 hover:bg-blue-50 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{formatNumber(meme.comments)}</span>
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => onShare(meme.id)}
            className="flex items-center space-x-2 text-slate-600 hover:text-green-500 hover:bg-green-50 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>{formatNumber(meme.shares)}</span>
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
};

export default MemeCard;