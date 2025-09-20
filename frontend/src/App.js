import React, { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
import { Button } from "./components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Input } from "./components/ui/input";
import { 
  TrendingUp, 
  Sparkles, 
  Home, 
  Image, 
  BarChart3, 
  Search,
  Menu,
  X
} from "lucide-react";
import MemeCard from "./components/MemeCard";
import CoinCard from "./components/CoinCard";
import MemeGenerator from "./components/MemeGenerator";
import { mockMemes, mockTrendingCoins, mockUser } from "./data/mock";

const Navigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Feed', icon: Home },
    { path: '/generate', label: 'Generate', icon: Image },
    { path: '/trending', label: 'Trending', icon: BarChart3 },
  ];

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-slate-100 to-slate-200 flex items-center justify-center p-1">
              <img 
                src="https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png"
                alt="CryptoMemes Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <span className="text-xl font-bold text-slate-800">CryptoMemes</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.path;
              
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-colors ${
                    isActive 
                      ? 'bg-slate-100 text-slate-800' 
                      : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <Input
                placeholder="Search memes..."
                className="pl-10 w-64 bg-slate-50 border-slate-200"
              />
            </div>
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
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                      isActive 
                        ? 'bg-slate-100 text-slate-800' 
                        : 'text-slate-600 hover:text-slate-800 hover:bg-slate-50'
                    }`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="font-medium">{item.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const HomePage = () => {
  const [memes, setMemes] = useState(mockMemes);

  const handleLike = (memeId) => {
    setMemes(prev => prev.map(meme => 
      meme.id === memeId 
        ? { ...meme, likes: meme.likes + 1 }
        : meme
    ));
  };

  const handleComment = (memeId) => {
    alert(`Comments for meme ${memeId} (mock functionality)`);
  };

  const handleShare = (memeId) => {
    alert(`Sharing meme ${memeId} (mock functionality)`);
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-r from-slate-100 to-slate-200 mb-6">
            <img 
              src="https://customer-assets.emergentagent.com/job_bf3d1feb-7f8a-4276-ab17-9f95c108993d/artifacts/wiln800q_image.png"
              alt="CryptoMemes mascot"
              className="w-12 h-12 object-contain"
            />
          </div>
          <h1 className="text-4xl font-bold text-slate-800 mb-4">
            Welcome to CryptoMemes
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Create, share, and discover the funniest crypto memes. 
            Turn your trading emotions into viral content!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              asChild
              size="lg"
              className="bg-slate-800 hover:bg-slate-700 text-white px-8"
            >
              <Link to="/generate">
                <Sparkles className="w-5 h-5 mr-2" />
                Create Meme
              </Link>
            </Button>
            <Button 
              asChild
              variant="outline"
              size="lg"
              className="border-slate-300 text-slate-700 hover:bg-slate-50 px-8"
            >
              <Link to="/trending">
                <TrendingUp className="w-5 h-5 mr-2" />
                Trending Coins
              </Link>
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="bg-white shadow-md border-0 rounded-xl">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-slate-800 mb-2">47K+</div>
              <div className="text-slate-600">Memes Created</div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-md border-0 rounded-xl">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-slate-800 mb-2">12.5M</div>
              <div className="text-slate-600">Total Likes</div>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-md border-0 rounded-xl">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-bold text-slate-800 mb-2">234K</div>
              <div className="text-slate-600">Active Users</div>
            </CardContent>
          </Card>
        </div>

        {/* Memes Feed */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-slate-800 mb-6">Latest Memes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {memes.map((meme) => (
              <MemeCard
                key={meme.id}
                meme={meme}
                onLike={handleLike}
                onComment={handleComment}
                onShare={handleShare}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TrendingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-4">Trending Meme Coins</h1>
          <p className="text-slate-600">
            Track the hottest meme coins and their meme potential scores
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {mockTrendingCoins.map((coin, index) => (
            <CoinCard key={index} coin={coin} />
          ))}
        </div>

        {/* Meme Score Explanation */}
        <Card className="mt-8 bg-white shadow-md border-0 rounded-xl">
          <CardHeader>
            <CardTitle className="text-slate-800">What is Meme Score?</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-slate-600 mb-4">
              Our proprietary Meme Score analyzes social sentiment, community engagement, 
              and viral potential to rate each coin's meme-ability from 0 to 100.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge className="bg-emerald-100 text-emerald-700">90-100: Legendary Meme</Badge>
              <Badge className="bg-amber-100 text-amber-700">80-89: Strong Meme</Badge>
              <Badge className="bg-slate-100 text-slate-700">0-79: Growing Meme</Badge>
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
          <Route path="/generate" element={<MemeGenerator />} />
          <Route path="/trending" element={<TrendingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;