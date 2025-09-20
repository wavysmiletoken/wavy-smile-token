import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, TrendingDown } from 'lucide-react';

const CoinCard = ({ coin }) => {
  const isPositive = coin.change24h.startsWith('+');
  
  return (
    <Card className="w-full bg-white shadow-md hover:shadow-lg transition-all duration-300 border-0 rounded-xl overflow-hidden">
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center">
              <span className="text-sm font-bold text-slate-700">
                {coin.symbol.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800">{coin.symbol}</h3>
              <p className="text-sm text-slate-500">{coin.name}</p>
            </div>
          </div>
          
          <div className="text-right">
            <p className="font-bold text-slate-800">{coin.price}</p>
            <div className={`flex items-center space-x-1 ${
              isPositive ? 'text-emerald-600' : 'text-red-500'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              <span className="text-sm font-medium">{coin.change24h}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>Market Cap: {coin.marketCap}</span>
          <Badge 
            variant="outline" 
            className={`border-slate-200 ${
              coin.memeScore >= 90 ? 'text-emerald-600 bg-emerald-50' :
              coin.memeScore >= 80 ? 'text-amber-600 bg-amber-50' :
              'text-slate-600 bg-slate-50'
            }`}
          >
            Meme Score: {coin.memeScore}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
};

export default CoinCard;