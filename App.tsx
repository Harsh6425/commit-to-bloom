import React, { useState, useEffect } from 'react';
import { Sprout, Search, RefreshCw, Share2, Github, AlertCircle } from 'lucide-react';
import FloatingPetals from './components/FloatingPetals';
import GardenCell from './components/GardenCell';
import StatsCard from './components/StatsCard';
import { fetchGitHubData, generateMockData } from './services/githubService';
import { DayData, GardenStats } from './types';

function App() {
  const [username, setUsername] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [gardenData, setGardenData] = useState<DayData[]>([]);
  const [stats, setStats] = useState<GardenStats | null>(null);

  // Load sample data on mount
  useEffect(() => {
    loadMockData();
  }, []);

  const loadMockData = () => {
    const data = generateMockData();
    setGardenData(data.days);
    setStats(data.stats);
    setError(null);
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setUsername(searchQuery);

    try {
      // Small delay to show the "Spring" loading state
      await new Promise(r => setTimeout(r, 800)); 
      const data = await fetchGitHubData(searchQuery);
      setGardenData(data.days);
      setStats(data.stats);
    } catch (err) {
      setError("Couldn't find that garden. Showing sample bloom instead!");
      loadMockData();
    } finally {
      setLoading(false);
    }
  };

  const getMotivation = (health: number) => {
    if (health > 80) return "Your garden is flourishing beautifully! 🌸";
    if (health > 50) return "Great growth! Keep watering your ideas. 🌿";
    return "Every giant tree starts as a small seed. Keep going! 🌱";
  };

  return (
    <div className="relative min-h-screen font-sans selection:bg-cherry-blossom selection:text-forest-green">
      <FloatingPetals />

      <div className="relative z-10 container mx-auto px-4 py-8 max-w-5xl">
        
        {/* Header */}
        <header className="flex flex-col items-center mb-12 animate-fade-in">
          <div className="flex items-center gap-3 mb-2">
            <span className="text-4xl animate-bounce">🌸</span>
            <h1 className="text-4xl md:text-5xl font-bold text-forest-green tracking-tight">
              Commit-to-Bloom
            </h1>
            <span className="text-4xl animate-bounce" style={{ animationDelay: '0.5s' }}>🌸</span>
          </div>
          <p className="text-forest-green/80 font-medium text-lg">
            Watch your code grow into something beautiful
          </p>
        </header>

        {/* Search */}
        <div className="max-w-md mx-auto mb-12 animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <form onSubmit={handleSearch} className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Github className="h-5 w-5 text-forest-green/50" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Enter GitHub Username..."
              className="w-full pl-12 pr-4 py-4 rounded-full bg-white/60 backdrop-blur-md border-2 border-white/50 focus:border-cherry-blossom focus:ring-4 focus:ring-cherry-blossom/20 outline-none transition-all shadow-lg text-forest-green placeholder-forest-green/40"
            />
            <button 
              type="submit"
              disabled={loading}
              className="absolute right-2 top-2 bottom-2 bg-gradient-to-r from-cherry-blossom to-petal-pink text-white px-6 rounded-full font-bold shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-70 flex items-center gap-2"
            >
              {loading ? <RefreshCw className="animate-spin h-5 w-5" /> : <Search className="h-5 w-5" />}
              <span>Bloom</span>
            </button>
          </form>
          {error && (
            <div className="mt-4 bg-red-100/80 backdrop-blur border border-red-200 text-red-700 px-4 py-3 rounded-xl text-center shadow-sm flex items-center justify-center gap-2 animate-pulse">
              <AlertCircle className="h-5 w-5" />
              {error}
            </div>
          )}
        </div>

        {/* Main Dashboard */}
        {gardenData.length > 0 && stats && (
          <div className="space-y-8">
            
            {/* Streak Meter */}
            <div className="bg-white/40 backdrop-blur-md rounded-2xl p-6 border border-white/60 shadow-xl animate-fade-in" style={{ animationDelay: '0.3s' }}>
              <div className="flex justify-between items-end mb-2">
                <div>
                  <h3 className="text-xl font-bold text-forest-green flex items-center gap-2">
                    Current Streak
                    {stats.currentStreak > 0 ? '🔥' : '🍂'}
                  </h3>
                  <p className="text-sm text-forest-green/70 italic mt-1">{getMotivation(stats.healthScore)}</p>
                </div>
                <div className="text-3xl font-black text-petal-pink">
                  {stats.currentStreak} <span className="text-base font-medium text-forest-green/60">days</span>
                </div>
              </div>
              <div className="h-4 bg-white/50 rounded-full overflow-hidden shadow-inner">
                <div 
                  className={`h-full transition-all duration-1000 ease-out ${stats.currentStreak === 0 ? 'bg-amber-900/30' : 'bg-gradient-to-r from-soft-pink via-petal-pink to-spring-green relative'}`}
                  style={{ width: `${Math.min(100, stats.currentStreak * 10)}%` }}
                >
                  {stats.currentStreak > 0 && (
                    <div className="absolute inset-0 bg-white/20 animate-pulse-slow"></div>
                  )}
                </div>
              </div>
            </div>

            {/* The Garden */}
            <div className="bg-white/30 backdrop-blur-xl rounded-3xl p-8 border border-white/50 shadow-2xl relative overflow-hidden animate-fade-in" style={{ animationDelay: '0.4s' }}>
              {/* Corner Decorations */}
              <div className="absolute top-0 left-0 w-32 h-32 opacity-20 pointer-events-none -translate-x-10 -translate-y-10">
                <svg viewBox="0 0 100 100" fill="#FFB7C5"><circle cx="50" cy="50" r="50"/></svg>
              </div>
              <div className="absolute bottom-0 right-0 w-40 h-40 opacity-20 pointer-events-none translate-x-10 translate-y-10">
                 <svg viewBox="0 0 100 100" fill="#98FB98"><circle cx="50" cy="50" r="50"/></svg>
              </div>

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-forest-green flex items-center gap-2">
                  <Sprout className="text-spring-green fill-current" />
                  Your Digital Garden
                </h2>
                <div className="flex gap-2 text-xs font-medium text-forest-green/60 bg-white/40 px-3 py-1 rounded-full">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#8B4513]/30"></span> 0</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-spring-green/40"></span> 1-2</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-fresh-mint/50"></span> 3-5</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cherry-blossom/40"></span> 6+</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-forest-green/20"></span> Streak</span>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-7 gap-3 md:gap-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-xs font-bold text-forest-green/50 uppercase tracking-wider mb-2">
                    {day}
                  </div>
                ))}
                {gardenData.map((day, index) => (
                  <GardenCell key={day.date} data={day} index={index} />
                ))}
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <StatsCard 
                title="Total Blooms" 
                value={stats.totalCommits} 
                icon="🌸"
                delay={0.5}
              />
               <StatsCard 
                title="Best Streak" 
                value={stats.longestStreak} 
                icon="🏆"
                delay={0.6}
              />
               <StatsCard 
                title="Peak Day" 
                value={stats.mostProductiveDay} 
                icon="📅"
                delay={0.7}
              />
               <StatsCard 
                title="Garden Health" 
                value={`${stats.healthScore}%`} 
                icon="💖"
                delay={0.8}
              />
            </div>

            {/* Footer Action */}
            <div className="flex justify-center pb-8 animate-fade-in" style={{ animationDelay: '1s' }}>
              <button className="flex items-center gap-2 text-forest-green/60 hover:text-forest-green transition-colors font-medium">
                <Share2 className="h-4 w-4" /> Share your Garden
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;