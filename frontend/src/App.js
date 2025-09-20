import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { 
  TrendingUp, 
  Copy, 
  ExternalLink,
  Twitter,
  Send,
  MessageCircle,
  Users,
  Menu,
  X,
  Star,
  Shield,
  Zap,
  Gift
} from "lucide-react";
import TokenStats from "./components/TokenStats";
import Tokenomics from "./components/Tokenomics";
import Roadmap from "./components/Roadmap";
import { tokenData, features, teamMembers, socialLinks, partnerships } from "./data/mock";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/buy', label: 'Buy WST' },
    { path: '/tokenomics', label: 'Tokenomics' },
    { path: '/roadmap', label: 'Roadmap' },
  ];

  const copyContract = () => {
    navigator.clipboard.writeText(tokenData.contractAddress);
    alert('Contract address copied!');
  };

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center p-1">
              <img 
                src={tokenData.logo}
                alt="Wavy Smile Token Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="text-xl font-bold text-slate-800">Wavy Smile Token</span>
              <div className="text-xs text-slate-500">Fair Launch • 100% Community</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-3 py-2 rounded-lg transition-colors font-medium ${
                    isActive 
                      ? 'bg-slate-100 text-slate-800' 
                      : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Contract Address & Buy Button */}
          <div className="hidden md:flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={copyContract}
              className="flex items-center space-x-2 border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              <Copy className="w-3 h-3" />
              <span className="font-mono text-xs">
                {tokenData.contractAddress.slice(0, 6)}...{tokenData.contractAddress.slice(-4)}
              </span>
            </Button>
            
            <Button 
              size="sm"
              className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white font-semibold"
            >
              Buy WST
            </Button>
          </div>

          {/* Mobile menu button */}
          <Button
            variant="ghost"
            size="sm"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </Button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`px-3 py-2 rounded-lg transition-colors font-medium ${
                      isActive 
                        ? 'bg-slate-100 text-slate-800' 
                        : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.label}
                  </Link>
                );
              })}
              
              <div className="pt-2 space-y-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={copyContract}
                  className="w-full justify-start border-slate-300 text-slate-700"
                >
                  <Copy className="w-3 h-3 mr-2" />
                  Copy Contract
                </Button>
                
                <Button 
                  size="sm"
                  className="w-full bg-gradient-to-r from-green-600 to-blue-600 text-white"
                >
                  Buy WST
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const HomePage = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-32 h-32 rounded-full bg-white shadow-xl mb-8 p-4">
              <img 
                src={tokenData.logo}
                alt="Wavy Smile Token"
                className="w-full h-full object-contain"
              />
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold text-slate-800 mb-6">
              Wavy Smile Token
            </h1>
            
            <p className="text-2xl text-slate-600 mb-4 max-w-3xl mx-auto">
              {tokenData.tagline}
            </p>
            
            <p className="text-lg text-slate-600 mb-12 max-w-4xl mx-auto">
              {tokenData.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl"
              >
                <TrendingUp className="w-5 h-5 mr-2" />
                Buy WST on pump.fun
              </Button>
              
              <Button 
                variant="outline"
                size="lg"
                className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8 py-4 text-lg font-semibold rounded-xl"
              >
                <ExternalLink className="w-5 h-5 mr-2" />
                View Chart
              </Button>
            </div>

            {/* Social Links */}
            <div className="flex justify-center space-x-6">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 px-4 py-2 bg-white rounded-lg shadow-md hover:shadow-lg transition-all"
                >
                  {social.platform === 'Twitter' && <Twitter className="w-4 h-4 text-blue-500" />}
                  {social.platform === 'Telegram' && <Send className="w-4 h-4 text-blue-500" />}
                  {social.platform === 'Discord' && <MessageCircle className="w-4 h-4 text-indigo-500" />}
                  {social.platform === 'Reddit' && <Users className="w-4 h-4 text-orange-500" />}
                  <span className="text-sm font-medium text-slate-700">{social.followers || social.members}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Token Stats */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <TokenStats />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Why Choose WST?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Wavy Smile Token is 100% community-owned, fair launched on pump.fun with zero team allocation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="bg-gradient-to-br from-slate-50 to-white shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-lg font-bold text-slate-800 mb-2">{feature.title}</h3>
                  <p className="text-sm text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Partnerships */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Trusted Partners</h2>
            <p className="text-slate-600">Listed and supported by top crypto platforms</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {partnerships.map((partner, index) => (
              <div key={index} className="flex items-center justify-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <span className="font-semibold text-slate-700">{partner}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-800 mb-4">Community Team</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our volunteer community members work together to grow WST organically, with no team allocation or centralized control.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center p-2">
                    <img 
                      src={member.avatar}
                      alt={member.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-sm text-slate-600">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to Join the Wavy Revolution?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join the 100% community-owned movement. Fair launched, no team tokens, pure community power!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-white text-green-600 hover:bg-green-50 px-8 py-4 text-lg font-semibold rounded-xl"
            >
              <TrendingUp className="w-5 h-5 mr-2" />
              Buy WST Now
            </Button>
            
            <Button 
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-4 text-lg font-semibold rounded-xl"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Join Community
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

const TokenomicsPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Tokenomics />
      </div>
    </div>
  );
};

const RoadmapPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Roadmap />
      </div>
    </div>
  );
};

const BuyPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800 mb-4">Buy Wavy Smile Token</h1>
          <p className="text-slate-600">Get your WST tokens directly from pump.fun</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50 border-b">
              <CardTitle className="text-slate-800">Buy on pump.fun (Original Launch)</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <p className="text-slate-600">Trade on the original launch platform</p>
                <div className="space-y-3">
                  <Button className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white">
                    Buy on pump.fun
                  </Button>
                  <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white">
                    Buy on Jupiter
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 border-b">
              <CardTitle className="text-slate-800">Coming Soon</CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="space-y-4">
                <p className="text-slate-600">More platforms coming as we grow</p>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full" disabled>
                    Raydium (Coming Soon)
                  </Button>
                  <Button variant="outline" className="w-full" disabled>
                    Gate.io (Community Vote)
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="mt-8 bg-white shadow-lg border-0 rounded-2xl overflow-hidden">
          <CardContent className="p-6">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Contract Address</h3>
            <div className="flex items-center space-x-3 p-4 bg-slate-50 rounded-xl">
              <code className="flex-1 font-mono text-sm text-slate-700">{tokenData.contractAddress}</code>
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => {
                  navigator.clipboard.writeText(tokenData.contractAddress);
                  alert('Contract address copied!');
                }}
              >
                <Copy className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/buy" element={<BuyPage />} />
          <Route path="/tokenomics" element={<TokenomicsPage />} />
          <Route path="/roadmap" element={<RoadmapPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;