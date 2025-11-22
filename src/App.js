import React, { useState, useMemo, useEffect } from 'react';
import './App.css';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';
import { Moon, Sun, Home, TrendingUp, Wallet, Menu, X, ArrowUpRight, ArrowDownLeft, Bell } from 'lucide-react';

const App = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const theme = {
    bg: darkMode ? '#0f172a' : '#f8fafc',
    card: darkMode ? '#1e293b' : '#ffffff',
    border: darkMode ? '#334155' : '#e2e8f0',
    text: darkMode ? '#f1f5f9' : '#0f172a',
    textMuted: darkMode ? '#94a3b8' : '#64748b',
    accent1: darkMode ? '#06b6d4' : '#0891b2',
    accent2: darkMode ? '#a855f7' : '#9333ea',
    accent3: darkMode ? '#10b981' : '#059669',
    hover: darkMode ? '#334155' : '#f1f5f9'
  };

  // --- Dummy Crypto Data ---
  const trendingCoins = [
    { symbol: 'BTC', name: 'Bitcoin', price: 45200, change: 6.38 },
    { symbol: 'ETH', name: 'Ethereum', price: 2460, change: 7.89 },
    { symbol: 'SOL', name: 'Solana', price: 106, change: 11.58 },
    { symbol: 'XRP', name: 'Ripple', price: 2.35, change: 9.52 },
    { symbol: 'ADA', name: 'Cardano', price: 1.23, change: 5.2 },
    { symbol: 'DOGE', name: 'Dogecoin', price: 0.085, change: 3.9 },
    { symbol: 'DOT', name: 'Polkadot', price: 20.1, change: 8.1 },
    { symbol: 'BNB', name: 'Binance Coin', price: 340, change: 4.7 },
    { symbol: 'LTC', name: 'Litecoin', price: 180, change: 6.2 },
    { symbol: 'AVAX', name: 'Avalanche', price: 65, change: 7.0 }
  ];

  const topGainers = trendingCoins.slice(0, 5);
  const topLosers = trendingCoins.slice(-5).map(c => ({ ...c, change: -c.change }));

  const marketStats = [
    { label: 'Market Cap', value: '$2.8T', change: '+4.2%' },
    { label: '24h Volume', value: '$125B', change: '+12.5%' },
    { label: 'BTC Dominance', value: '54.3%', change: '+1.2%' },
    { label: 'Fear & Greed', value: '72', change: '+8%' }
  ];

  const portfolio = [
    { symbol: 'BTC', amount: 0.5, avgPrice: 42000, currentPrice: 45200 },
    { symbol: 'ETH', amount: 5, avgPrice: 2300, currentPrice: 2460 },
    { symbol: 'SOL', amount: 25, avgPrice: 95, currentPrice: 106 }
  ];

  const portfolioStats = useMemo(() => {
    const totalValue = portfolio.reduce((sum, asset) => sum + asset.amount * asset.currentPrice, 0);
    const totalInvested = portfolio.reduce((sum, asset) => sum + asset.amount * asset.avgPrice, 0);
    const gain = totalValue - totalInvested;
    const gainPercent = ((gain / totalInvested) * 100).toFixed(2);
    return { totalValue: totalValue.toFixed(2), gain: gain.toFixed(2), gainPercent };
  }, [portfolio]);

  const COLORS = [theme.accent1, theme.accent2, theme.accent3, theme.accent1, theme.accent2];

  const Sparkline = ({ data, color }) => (
    <svg viewBox="0 0 80 24" className="sparkline">
      <polyline
        points={data.map((v, i) => `${(i / (data.length - 1)) * 80},${24 - (v / Math.max(...data)) * 20}`).join(' ')}
        fill="none"
        stroke={color}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );

  const StatCard = ({ label, value, change }) => (
    <div className="card stat-card" style={{ backgroundColor: theme.card, borderColor: theme.border }}>
      <p className="text-muted">{label}</p>
      <p className="text-xl font-bold">{value}</p>
      <p className={`text-xs ${change.includes('+') ? 'gain' : 'loss'}`}>{change}</p>
    </div>
  );

  const CryptoRow = ({ coin }) => (
    <div className="card crypto-row" style={{ backgroundColor: theme.card, borderColor: theme.border }}>
      <div className="crypto-info">
        <span className="crypto-symbol">{coin.symbol}</span>
        <span className="crypto-name">{coin.name}</span>
      </div>
      <div className="crypto-price">${coin.price.toLocaleString()}</div>
      <div className={`crypto-change ${coin.change > 0 ? 'gain' : 'loss'}`}>{coin.change > 0 ? '+' : ''}{coin.change}%</div>
    </div>
  );

  const renderHome = () => (
    <div className="page-content">
      <h2 className="page-title">Trending Coins</h2>
      <div className="cards-grid">
        {trendingCoins.map(coin => <CryptoRow key={coin.symbol} coin={coin} />)}
      </div>

      <h2 className="page-title">Top Gainers</h2>
      <div className="cards-grid">
        {topGainers.map(coin => <CryptoRow key={coin.symbol} coin={coin} />)}
      </div>

      <h2 className="page-title">Top Losers</h2>
      <div className="cards-grid">
        {topLosers.map(coin => <CryptoRow key={coin.symbol} coin={coin} />)}
      </div>

      <div className="cta-banner">Join CryptoMetrics Today!</div>
    </div>
  );

  const renderMarkets = () => (
    <div className="page-content">
      <h2 className="page-title">Global Market Stats</h2>
      <div className="cards-grid">
        {marketStats.map(stat => <StatCard key={stat.label} label={stat.label} value={stat.value} change={stat.change} />)}
      </div>

      <h2 className="page-title">Coins Table</h2>
      <div className="cards-grid">
        {trendingCoins.map(coin => <CryptoRow key={coin.symbol} coin={coin} />)}
      </div>

      <div className="cta-banner">Explore All Markets!</div>
    </div>
  );

  const renderPortfolio = () => (
    <div className="page-content">
      <h2 className="page-title">Portfolio Overview</h2>
      <div className="cards-grid">
        <StatCard label="Total Value" value={`$${portfolioStats.totalValue}`} change="Portfolio Value" />
        <StatCard label="Total Gain" value={`$${portfolioStats.gain}`} change={`${portfolioStats.gainPercent}%`} />
        <StatCard label="Assets" value={portfolio.length} change="Active Coins" />
      </div>

      <h2 className="page-title">Holdings</h2>
      <div className="cards-grid">
        {portfolio.map(asset => (
          <div key={asset.symbol} className="card holding-card" style={{ backgroundColor: theme.card, borderColor: theme.border }}>
            <div className="holding-info">
              <span>{asset.symbol}</span>
              <span>{asset.amount} coins</span>
            </div>
            <div className="holding-stats">
              <span>${(asset.amount * asset.currentPrice).toFixed(2)}</span>
              <span className={asset.currentPrice - asset.avgPrice > 0 ? 'gain' : 'loss'}>
                {((asset.currentPrice - asset.avgPrice) / asset.avgPrice * 100).toFixed(2)}%
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="cta-banner">Invest More!</div>
    </div>
  );

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <header className="app-header">
        <div className="logo">₿ CryptoMetrics</div>

        {/* Desktop nav */}
        {!isMobile && (
          <nav className="nav-links">
            <button onClick={() => setCurrentPage('home')} className={currentPage==='home'?'active':''}>Home</button>
            <button onClick={() => setCurrentPage('markets')} className={currentPage==='markets'?'active':''}>Markets</button>
            <button onClick={() => setCurrentPage('portfolio')} className={currentPage==='portfolio'?'active':''}>Portfolio</button>
          </nav>
        )}

        <div className="header-actions">
          <button onClick={() => setDarkMode(!darkMode)}>{darkMode ? <Sun /> : <Moon />}</button>
          {/* Mobile toggle */}
          {isMobile && (
            <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          )}
        </div>
      </header>

      {/* Mobile nav */}
      {isMobile && mobileMenuOpen && (
        <nav className="mobile-nav">
          <button onClick={() => { setCurrentPage('home'); setMobileMenuOpen(false); }}>Home</button>
          <button onClick={() => { setCurrentPage('markets'); setMobileMenuOpen(false); }}>Markets</button>
          <button onClick={() => { setCurrentPage('portfolio'); setMobileMenuOpen(false); }}>Portfolio</button>
        </nav>
      )}

      <main className="app-content">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'markets' && renderMarkets()}
        {currentPage === 'portfolio' && renderPortfolio()}
      </main>

      <footer className="app-footer">
        © 2025 CryptoMetrics. All Rights Reserved.
      </footer>
    </div>
  );
};

export default App;
