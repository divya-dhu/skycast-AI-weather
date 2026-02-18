
import React, { useState, useEffect } from 'react';
import { SearchState, WeatherData } from './types';
import { fetchWeatherInfo } from './services/geminiService';
import SearchBar from './components/SearchBar';
import WeatherChart from './components/WeatherChart';
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun, 
  Eye, 
  Gauge, 
  CloudLightning,
  ExternalLink,
  Sparkles,
  Calendar
} from 'lucide-react';

const App: React.FC = () => {
  const [state, setState] = useState<SearchState>({
    loading: false,
    error: null,
    data: null
  });

  const handleSearch = async (location: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchWeatherInfo(location);
      setState({ loading: false, data, error: null });
    } catch (err: any) {
      console.error(err);
      setState({ 
        loading: false, 
        data: null, 
        error: err.message || 'The meteorological service is temporarily unavailable. Please try again.' 
      });
    }
  };

  useEffect(() => {
    handleSearch('San Francisco');
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <header className="text-center mb-12">
        <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 px-4 py-1.5 rounded-full text-blue-400 text-sm font-medium mb-6">
          <Sparkles size={14} />
          Powered by Gemini 3 Flash
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight">
          SkyCast <span className="text-blue-500">AI</span>
        </h1>
        <p className="text-white/40 text-lg max-w-xl mx-auto">
          Next-generation weather intelligence with deep semantic analysis and real-time grounding.
        </p>
      </header>

      <SearchBar onSearch={handleSearch} loading={state.loading} />

      {state.error && (
        <div className="max-w-2xl mx-auto bg-red-500/10 border border-red-500/20 text-red-400 p-6 rounded-2xl flex items-start gap-4 mb-10">
          <div className="bg-red-500/20 p-2 rounded-lg">
            <CloudLightning size={20} />
          </div>
          <div>
            <h4 className="font-bold">System Warning</h4>
            <p className="text-sm opacity-80">{state.error}</p>
          </div>
        </div>
      )}

      {state.loading && !state.data && (
        <div className="flex flex-col items-center justify-center py-32 space-y-6">
          <div className="relative">
            <div className="w-16 h-16 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-blue-500/10 rounded-full blur-xl animate-pulse"></div>
            </div>
          </div>
          <p className="text-white/40 font-medium animate-pulse tracking-widest uppercase text-xs">Synthesizing Datasets</p>
        </div>
      )}

      {state.data && (
        <div className={`space-y-8 transition-all duration-700 ${state.loading ? 'opacity-40 grayscale blur-sm' : 'opacity-100'}`}>
          {/* Main Hero Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Current Weather Module */}
            <div className="lg:col-span-8 glass rounded-[2.5rem] p-8 md:p-12 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-[100px] -mr-32 -mt-32"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 relative z-10">
                <div>
                  <h2 className="text-4xl font-bold mb-2">{state.data.location}</h2>
                  <div className="flex items-center gap-2 text-white/50">
                    <Calendar size={16} />
                    <span className="text-sm">
                      {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
                    </span>
                  </div>
                </div>
                <div className="mt-6 md:mt-0 flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-7xl md:text-8xl font-black tracking-tighter bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent">
                      {Math.round(state.data.current.temp)}°
                    </div>
                    <div className="text-xl font-semibold text-blue-400 mt-[-10px]">{state.data.current.condition}</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 relative z-10">
                <StatCard icon={<Thermometer size={18}/>} label="Feels Like" value={`${state.data.current.feelsLike}°`} color="text-orange-400" />
                <StatCard icon={<Droplets size={18}/>} label="Humidity" value={`${state.data.current.humidity}%`} color="text-blue-400" />
                <StatCard icon={<Wind size={18}/>} label="Wind Speed" value={`${state.data.current.windSpeed} km/h`} color="text-emerald-400" />
                <StatCard icon={<Sun size={18}/>} label="UV Index" value={state.data.current.uvIndex} color="text-yellow-400" />
              </div>

              <div className="mt-12 bg-blue-500/5 rounded-3xl p-6 border border-blue-500/10 flex items-start gap-4 glow">
                <div className="bg-blue-500/20 p-2 rounded-xl text-blue-400 shrink-0">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-blue-400/60 mb-1">Semantic Insights</h3>
                  <p className="text-white/80 leading-relaxed font-medium">
                    {state.data.aiInsights}
                  </p>
                </div>
              </div>
            </div>

            {/* Weekly Outlook Sidebar */}
            <div className="lg:col-span-4 glass rounded-[2.5rem] p-8">
              <h3 className="text-xl font-bold mb-8 flex items-center gap-2">
                <Calendar size={20} className="text-blue-500" />
                Weekly Forecast
              </h3>
              <div className="space-y-4">
                {state.data.forecast.map((f, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 glass-hover transition-all">
                    <span className="font-bold text-white/60">{f.day}</span>
                    <span className="text-xs uppercase font-bold text-blue-400/80 px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20">
                      {f.condition}
                    </span>
                    <span className="font-black text-xl">{Math.round(f.temp)}°</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Secondary Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Trends Chart */}
            <div className="lg:col-span-2 glass rounded-[2.5rem] p-8">
              <h3 className="text-xl font-bold mb-8">Temperature Trends</h3>
              <WeatherChart data={state.data.history} />
            </div>

            {/* Grounding & Metadata */}
            <div className="lg:col-span-1 glass rounded-[2.5rem] p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-8">Metrics & Sources</h3>
                <div className="grid grid-cols-1 gap-4 mb-8">
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="text-blue-400"><Eye size={18} /></div>
                      <span className="text-sm text-white/50">Visibility</span>
                    </div>
                    <span className="font-bold">{state.data.current.visibility}</span>
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5">
                    <div className="flex items-center gap-3">
                      <div className="text-emerald-400"><Gauge size={18} /></div>
                      <span className="text-sm text-white/50">Atm. Pressure</span>
                    </div>
                    <span className="font-bold">{state.data.current.pressure}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-xs font-black text-white/20 uppercase tracking-[0.2em]">Verified Citations</h4>
                  <div className="space-y-3">
                    {state.data.sources.map((s, i) => (
                      <a 
                        key={i} 
                        href={s.uri} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center justify-between group p-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 transition-colors"
                      >
                        <span className="text-sm text-white/60 group-hover:text-blue-400 truncate pr-4">{s.title}</span>
                        <ExternalLink size={14} className="text-white/20 group-hover:text-blue-400 shrink-0" />
                      </a>
                    ))}
                    {state.data.sources.length === 0 && (
                      <p className="text-white/20 text-xs italic py-2">Deep knowledge extraction complete (No external links required).</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-white/5 text-[10px] text-white/20 uppercase tracking-widest text-center">
                Sync Status: Optimized / Low Latency
              </div>
            </div>
          </div>
        </div>
      )}

      <footer className="mt-24 text-center">
        <div className="w-12 h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent mx-auto mb-8"></div>
        <p className="text-white/10 text-xs uppercase tracking-[0.5em] font-medium">
          SkyCast AI &bull; {new Date().getFullYear()} Precision Meteorological Intelligence
        </p>
      </footer>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string | number; color: string }> = ({ icon, label, value, color }) => (
  <div className="bg-white/5 p-5 rounded-3xl border border-white/5 glass-hover group">
    <div className={`${color} mb-3 group-hover:scale-110 transition-transform duration-300`}>{icon}</div>
    <div className="text-white/30 text-xs uppercase mb-1 font-bold tracking-wider">{label}</div>
    <div className="text-2xl font-black">{value}</div>
  </div>
);

export default App;
