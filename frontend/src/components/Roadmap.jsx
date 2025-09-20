import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { CheckCircle, Clock, Circle } from 'lucide-react';
import { roadmap } from '../data/mock';

const Roadmap = () => {
  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="w-6 h-6 text-green-600" />;
      case 'current':
        return <Clock className="w-6 h-6 text-blue-600" />;
      default:
        return <Circle className="w-6 h-6 text-slate-400" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-700';
      case 'current':
        return 'bg-blue-100 text-blue-700';
      default:
        return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-4">Roadmap</h2>
        <p className="text-slate-600 max-w-2xl mx-auto">
          Our journey to make SMILE the happiest and most successful meme token in crypto
        </p>
      </div>

      <div className="grid gap-6">
        {roadmap.map((phase, index) => (
          <Card key={index} className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
            <CardContent className="p-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  {getStatusIcon(phase.status)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-xl font-bold text-slate-800">{phase.phase}</h3>
                    <Badge className={getStatusColor(phase.status)}>
                      {phase.status === 'completed' ? 'Completed' : 
                       phase.status === 'current' ? 'In Progress' : 'Upcoming'}
                    </Badge>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-slate-700 mb-4">{phase.title}</h4>
                  
                  <div className="grid md:grid-cols-2 gap-3">
                    {phase.items.map((item, itemIndex) => (
                      <div key={itemIndex} className="flex items-center space-x-2">
                        <div className={`w-2 h-2 rounded-full ${
                          phase.status === 'completed' ? 'bg-green-500' :
                          phase.status === 'current' ? 'bg-blue-500' : 'bg-slate-300'
                        }`}></div>
                        <span className="text-slate-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Roadmap;