import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PieChart } from 'lucide-react';
import { tokenomics } from '../data/mock';

const Tokenomics = () => {
  return (
    <Card className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-slate-50 to-slate-100 border-b">
        <CardTitle className="flex items-center space-x-3 text-slate-800">
          <PieChart className="w-6 h-6 text-blue-600" />
          <span>Tokenomics</span>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="p-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Pie Chart Representation */}
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64">
              <div className="w-full h-full rounded-full bg-gradient-to-r from-blue-500 via-green-500 via-purple-500 via-orange-500 to-pink-500 p-1">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
                  <div className="text-center">
                    <img 
                      src="https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png"
                      alt="SMILE Token"
                      className="w-20 h-20 mx-auto mb-2"
                    />
                    <p className="text-lg font-bold text-slate-800">100B</p>
                    <p className="text-sm text-slate-600">Total Supply</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Legend */}
          <div className="space-y-4">
            {tokenomics.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                <div className="flex items-center space-x-3">
                  <div className={`w-4 h-4 rounded-full ${item.color}`}></div>
                  <span className="font-medium text-slate-800">{item.category}</span>
                </div>
                <div className="text-right">
                  <p className="font-bold text-slate-800">{item.percentage}%</p>
                  <p className="text-sm text-slate-600">{(100 * item.percentage / 100).toFixed(0)}B SMILE</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
          <h4 className="font-bold text-slate-800 mb-2">Key Features:</h4>
          <ul className="text-sm text-slate-700 space-y-1">
            <li>• 2% Auto-burn on every transaction</li>
            <li>• 3% Reflection rewards to holders</li>
            <li>• Locked liquidity for 2 years</li>
            <li>• Team tokens vested for 12 months</li>
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default Tokenomics;