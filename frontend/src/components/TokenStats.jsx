import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { TrendingUp, Users, Coins, Flame } from 'lucide-react';
import { tokenData } from '../data/mock';

const TokenStats = () => {
  const stats = [
    {
      label: "Price",
      value: tokenData.price,
      change: tokenData.change24h,
      icon: TrendingUp,
      color: "text-green-600"
    },
    {
      label: "Market Cap",
      value: tokenData.marketCap,
      subtitle: "Fully Diluted",
      icon: Coins,
      color: "text-blue-600"
    },
    {
      label: "Holders",
      value: tokenData.holders,
      subtitle: "Diamond Hands",
      icon: Users,
      color: "text-purple-600"
    },
    {
      label: "Burned",
      value: "42B SMILE",
      subtitle: "Tokens Burned",
      icon: Flame,
      color: "text-red-600"
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        
        return (
          <Card key={index} className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                {stat.change && (
                  <Badge className="bg-green-100 text-green-700 font-semibold">
                    {stat.change}
                  </Badge>
                )}
              </div>
              
              <div>
                <p className="text-2xl font-bold text-slate-800 mb-1">{stat.value}</p>
                <p className="text-sm text-slate-600">{stat.subtitle || stat.label}</p>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
};

export default TokenStats;