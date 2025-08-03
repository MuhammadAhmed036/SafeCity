"use client";
import React, { useState, useEffect, useRef } from 'react';
import { 
  Camera, Shield, AlertTriangle, Activity, Users, MapPin, Bell, Settings, 
  Search, Filter, Menu, X, Home, BarChart3, Eye, Plus, RefreshCw,
  CheckCircle, XCircle, AlertCircle, Zap, ChevronRight, ChevronDown,
  TrendingUp, Clock, Wifi, WifiOff, Play, Pause
} from 'lucide-react';

export default function DarkSafeCityDashboard() {
  const mapRef = useRef(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [expandedAlert, setExpandedAlert] = useState(null);
  const [currentTime, setCurrentTime] = useState(new Date());
  
  const [alerts, setAlerts] = useState([
    { 
      id: 1, 
      type: 'warning', 
      title: 'Motion Detected',
      message: 'Unusual activity detected at main entrance', 
      time: '2 min ago', 
      location: 'Main St & 5th Ave',
      priority: 'medium',
      resolved: false,
      cameraId: 1
    },
    { 
      id: 2, 
      type: 'info', 
      title: 'Maintenance Mode',
      message: 'Scheduled maintenance in progress', 
      time: '15 min ago', 
      location: 'Park Avenue',
      priority: 'low',
      resolved: false,
      cameraId: 5
    },
    { 
      id: 3, 
      type: 'critical', 
      title: 'Security Breach',
      message: 'Unauthorized access attempt detected', 
      time: '1 hour ago', 
      location: 'Security Gate A',
      priority: 'high',
      resolved: false,
      cameraId: 3
    }
  ]);
  
  const [stats, setStats] = useState({
    activeCameras: 24,
    totalCameras: 28,
    activeIncidents: 3,
    resolvedToday: 12,
    systemHealth: 96,
    dataProcessed: '2.4TB',
    uptime: '99.8%',
    responseTime: '1.2s'
  });

  const [selectedCamera, setSelectedCamera] = useState(null);
  const [recentActivity, setRecentActivity] = useState([
    { id: 1, action: 'Camera 3 - Motion detected', time: '2 min ago', type: 'detection' },
    { id: 2, action: 'User logged in - Admin', time: '5 min ago', type: 'user' },
    { id: 3, action: 'System backup completed', time: '15 min ago', type: 'system' },
    { id: 4, action: 'Camera 7 - Maintenance started', time: '1 hour ago', type: 'maintenance' },
    { id: 5, action: 'Alert resolved - Gate A', time: '2 hours ago', type: 'resolved' }
  ]);

  const cameras = [
    { id: 1, name: 'Main Entrance', lat: 33.6844, lng: 73.0479, status: 'active', zone: 'Zone A', lastSeen: '2 min ago', quality: 'HD' },
    { id: 2, name: 'Parking Lot', lat: 33.6884, lng: 73.0519, status: 'active', zone: 'Zone A', lastSeen: '1 min ago', quality: '4K' },
    { id: 3, name: 'Back Gate', lat: 33.6904, lng: 73.0559, status: 'warning', zone: 'Zone B', lastSeen: '5 min ago', quality: 'HD' },
    { id: 4, name: 'Loading Dock', lat: 33.6924, lng: 73.0599, status: 'active', zone: 'Zone B', lastSeen: '3 min ago', quality: 'FHD' },
    { id: 5, name: 'Emergency Exit', lat: 33.6864, lng: 73.0639, status: 'offline', zone: 'Zone C', lastSeen: '2 hours ago', quality: 'HD' },
  ];

  const menuItems = [
    { id: 'overview', label: 'Dashboard', icon: Home },
    { id: 'cameras', label: 'Cameras', icon: Camera, badge: '28' },
    { id: 'alerts', label: 'Alerts', icon: Bell, badge: stats.activeIncidents },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users, badge: '12' },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  // Update current time
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let map = null;
    
    if (typeof window !== 'undefined' && mapRef.current && !mapRef.current._leaflet_id) {
      const cssLink = document.createElement('link');
      cssLink.rel = 'stylesheet';
      cssLink.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/leaflet.css';
      document.head.appendChild(cssLink);
      
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/leaflet.min.js';
      script.onload = () => {
        const L = window.L;
        
        delete L.Icon.Default.prototype._getIconUrl;
        L.Icon.Default.mergeOptions({
          iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
          iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
          shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
        });

        map = L.map(mapRef.current, {
          attributionControl: false
        }).setView([33.6844, 73.0479], 13);
        
        // Dark theme tiles
        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
          attribution: '© OpenStreetMap contributors © CARTO'
        }).addTo(map);

        cameras.forEach(camera => {
          const getMarkerColor = (status) => {
            switch(status) {
              case 'active': return '#10b981';
              case 'warning': return '#f59e0b';
              case 'offline': return '#ef4444';
              default: return '#6b7280';
            }
          };

          const marker = L.circleMarker([camera.lat, camera.lng], {
            radius: 12,
            fillColor: getMarkerColor(camera.status),
            color: '#1f2937',
            weight: 3,
            opacity: 1,
            fillOpacity: 0.9
          }).addTo(map);

          marker.bindPopup(`
            <div class="p-4 bg-gray-900 text-white rounded-lg border border-gray-700 min-w-56">
              <h3 class="font-bold text-lg mb-2">${camera.name}</h3>
              <div class="space-y-2 text-sm">
                <div class="flex justify-between">
                  <span class="text-gray-400">Zone:</span>
                  <span class="text-blue-400">${camera.zone}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Status:</span>
                  <span class="capitalize ${camera.status === 'active' ? 'text-green-400' : camera.status === 'warning' ? 'text-yellow-400' : 'text-red-400'}">${camera.status}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Quality:</span>
                  <span class="text-purple-400">${camera.quality}</span>
                </div>
                <div class="flex justify-between">
                  <span class="text-gray-400">Last seen:</span>
                  <span class="text-gray-300">${camera.lastSeen}</span>
                </div>
              </div>
            </div>
          `);

          marker.on('click', () => {
            setSelectedCamera(camera);
          });
        });
      };
      
      document.head.appendChild(script);
    }
    
    return () => {
      if (map) {
        map.remove();
      }
    };
  }, []);

  const getAlertIcon = (type) => {
    switch(type) {
      case 'critical': return <XCircle className="w-5 h-5 text-red-400" />;
      case 'warning': return <AlertCircle className="w-5 h-5 text-yellow-400" />;
      default: return <CheckCircle className="w-5 h-5 text-blue-400" />;
    }
  };

  const getAlertStyles = (type) => {
    switch(type) {
      case 'critical': return 'bg-red-900/20 border-red-500/30 hover:bg-red-900/30';
      case 'warning': return 'bg-yellow-900/20 border-yellow-500/30 hover:bg-yellow-900/30';
      default: return 'bg-blue-900/20 border-blue-500/30 hover:bg-blue-900/30';
    }
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      high: 'bg-red-500/20 text-red-300 border-red-500/30',
      medium: 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30',
      low: 'bg-green-500/20 text-green-300 border-green-500/30'
    };
    return `px-2 py-1 text-xs font-medium rounded-full border ${styles[priority]}`;
  };

  const getActivityIcon = (type) => {
    switch(type) {
      case 'detection': return <Eye className="w-4 h-4 text-blue-400" />;
      case 'user': return <Users className="w-4 h-4 text-green-400" />;
      case 'system': return <Settings className="w-4 h-4 text-purple-400" />;
      case 'maintenance': return <AlertTriangle className="w-4 h-4 text-yellow-400" />;
      case 'resolved': return <CheckCircle className="w-4 h-4 text-emerald-400" />;
      default: return <Activity className="w-4 h-4 text-gray-400" />;
    }
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         alert.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || alert.type === selectedFilter;
    return matchesSearch && matchesFilter;
  });

  const resolveAlert = (alertId) => {
    setAlerts(alerts.map(alert => 
      alert.id === alertId ? { ...alert, resolved: true } : alert
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Enhanced Dark Sidebar */}
      <aside className={`fixed left-0 top-0 z-50 h-full w-80 bg-gradient-to-b from-gray-900 to-gray-800 border-r border-gray-700/50 transform transition-transform duration-300 ease-in-out ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0 backdrop-blur-xl`}>
        
        {/* Logo Section */}
        <div className="flex items-center justify-between p-6 border-b border-gray-700/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                SafeCity Pro
              </h1>
              <p className="text-xs text-gray-400">Security Command Center</p>
            </div>
          </div>
          <button 
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* System Status Cards */}
        <div className="p-6 space-y-4">
          <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 p-4 rounded-xl border border-green-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-green-300">System Status</span>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{stats.systemHealth}%</div>
            <div className="w-full bg-gray-700 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-500 to-emerald-400 h-2 rounded-full transition-all duration-1000"
                style={{ width: `${stats.systemHealth}%` }}
              ></div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/30">
              <div className="text-xs text-gray-400 mb-1">Uptime</div>
              <div className="text-lg font-bold text-blue-300">{stats.uptime}</div>
            </div>
            <div className="bg-gray-800/50 p-3 rounded-lg border border-gray-700/30">
              <div className="text-xs text-gray-400 mb-1">Response</div>
              <div className="text-lg font-bold text-purple-300">{stats.responseTime}</div>
            </div>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="px-6 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left transition-all duration-200 group ${
                  activeTab === item.id
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg shadow-blue-500/25'
                    : 'text-gray-300 hover:bg-gray-700/50 hover:text-white'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </div>
                {item.badge && (
                  <span className={`px-2 py-1 text-xs rounded-full ${
                    activeTab === item.id 
                      ? 'bg-white/20 text-white' 
                      : 'bg-gray-600 text-gray-300 group-hover:bg-gray-500'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Recent Activity */}
        <div className="p-6 mt-6">
          <h3 className="text-sm font-semibold text-gray-300 mb-4 flex items-center">
            <Activity className="w-4 h-4 mr-2" />
            Recent Activity
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-gray-800/30 border border-gray-700/30 hover:bg-gray-700/30 transition-colors">
                {getActivityIcon(activity.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-300 font-medium">{activity.action}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Time Display */}
        <div className="absolute bottom-6 left-6 right-6">
          <div className="bg-gradient-to-r from-gray-800 to-gray-700 p-4 rounded-xl border border-gray-600/30">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-400">Current Time</div>
                <div className="text-lg font-mono font-bold text-white">
                  {currentTime.toLocaleTimeString()}
                </div>
              </div>
              <Clock className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'lg:ml-80' : ''}`}>
        {/* Top Header */}
        <header className="bg-gray-900/80 backdrop-blur-xl border-b border-gray-700/50 sticky top-0 z-30">
          <div className="px-4 sm:px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setSidebarOpen(!sidebarOpen)}
                  className="p-2 rounded-lg hover:bg-gray-700/50 transition-colors"
                >
                  <Menu className="w-5 h-5 text-gray-400" />
                </button>
                <div>
                  <h1 className="text-xl sm:text-2xl font-bold text-white capitalize">
                    {activeTab === 'overview' ? 'Command Center' : activeTab}
                  </h1>
                  <p className="text-sm text-gray-400">Real-time security monitoring</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="relative hidden sm:block">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-64 bg-gray-800/50 border border-gray-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors text-white placeholder-gray-400"
                  />
                </div>
                
                <select
                  value={selectedFilter}
                  onChange={(e) => setSelectedFilter(e.target.value)}
                  className="px-3 py-2 bg-gray-800/50 border border-gray-600/50 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-white"
                >
                  <option value="all">All Alerts</option>
                  <option value="critical">Critical</option>
                  <option value="warning">Warning</option>
                  <option value="info">Info</option>
                </select>
                
                <button className="p-2 text-gray-400 hover:text-white hover:bg-gray-700/50 rounded-lg transition-colors">
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6">
          {activeTab === 'overview' && (
            <>
              {/* Enhanced Dark Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6">
                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 border border-gray-700/50 hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-2">Active Cameras</p>
                      <p className="text-3xl font-bold text-green-400">{stats.activeCameras}</p>
                      <p className="text-xs text-gray-500">of {stats.totalCameras} total</p>
                    </div>
                    <div className="p-3 bg-green-500/20 rounded-2xl group-hover:bg-green-500/30 transition-colors">
                      <Camera className="w-8 h-8 text-green-400" />
                    </div>
                  </div>
                  <div className="mt-4 w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-green-500 to-emerald-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${(stats.activeCameras / stats.totalCameras) * 100}%` }}
                    ></div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 border border-gray-700/50 hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-2">Active Incidents</p>
                      <p className="text-3xl font-bold text-red-400">{stats.activeIncidents}</p>
                      <p className="text-xs text-gray-500">need attention</p>
                    </div>
                    <div className="p-3 bg-red-500/20 rounded-2xl group-hover:bg-red-500/30 transition-colors">
                      <AlertTriangle className="w-8 h-8 text-red-400" />
                    </div>
                  </div>
                  <div className="mt-4 flex space-x-1">
                    {[...Array(stats.activeIncidents)].map((_, i) => (
                      <div key={i} className="flex-1 h-2 bg-red-500 rounded-full animate-pulse"></div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 border border-gray-700/50 hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-2">Resolved Today</p>
                      <p className="text-3xl font-bold text-blue-400">{stats.resolvedToday}</p>
                      <p className="text-xs text-gray-500">incidents closed</p>
                    </div>
                    <div className="p-3 bg-blue-500/20 rounded-2xl group-hover:bg-blue-500/30 transition-colors">
                      <Activity className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                  <div className="mt-4 text-sm text-green-400 font-medium flex items-center">
                    <TrendingUp className="w-4 h-4 mr-1" />
                    ↑ 12% from yesterday
                  </div>
                </div>

                <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl p-6 border border-gray-700/50 hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-400 mb-2">Data Processed</p>
                      <p className="text-3xl font-bold text-purple-400">{stats.dataProcessed}</p>
                      <p className="text-xs text-gray-500">today</p>
                    </div>
                    <div className="p-3 bg-purple-500/20 rounded-2xl group-hover:bg-purple-500/30 transition-colors">
                      <BarChart3 className="w-8 h-8 text-purple-400" />
                    </div>
                  </div>
                  <div className="mt-4 w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-500 to-pink-400 h-2 rounded-full w-4/5 transition-all duration-1000"></div>
                  </div>
                </div>
              </div>

              {/* Main Dashboard Grid */}
              <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                {/* Enhanced Dark Map Section */}
                <div className="xl:col-span-2">
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50 overflow-hidden">
                    <div className="p-6 bg-gradient-to-r from-gray-800/50 to-gray-700/50 border-b border-gray-700/50">
                      <div className="flex items-center justify-between">
                        <div>
                          <h2 className="text-xl font-bold text-white">Live Camera Network</h2>
                          <p className="text-sm text-gray-400 mt-1">Real-time monitoring across all zones</p>
                        </div>
                        <div className="flex items-center space-x-3 text-sm">
                          <div className="flex items-center space-x-2 bg-gray-700/50 px-3 py-1 rounded-full">
                            <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                            <span className="text-green-300 font-medium">Online</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-gray-700/50 px-3 py-1 rounded-full">
                            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                            <span className="text-yellow-300 font-medium">Warning</span>
                          </div>
                          <div className="flex items-center space-x-2 bg-gray-700/50 px-3 py-1 rounded-full">
                            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                            <span className="text-red-300 font-medium">Offline</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="relative">
                      <div ref={mapRef} className="w-full h-96"></div>
                      <div className="absolute top-4 right-4 bg-gray-800/90 backdrop-blur-sm rounded-lg shadow-lg p-2 border border-gray-600/50">
                        <button className="p-2 hover:bg-gray-700/50 rounded-md transition-colors">
                          <Eye className="w-4 h-4 text-gray-300" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Enhanced Right Sidebar */}
                <div className="space-y-6">
                  {/* Smart Alerts Panel */}
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50">
                    <div className="p-6 bg-gradient-to-r from-red-900/20 to-orange-900/20 border-b border-gray-700/50">
                      <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white">Critical Alerts</h2>
                        <span className="bg-red-500/20 text-red-300 px-3 py-1 rounded-full text-xs font-bold border border-red-500/30">
                          {filteredAlerts.filter(a => !a.resolved).length} Active
                        </span>
                      </div>
                    </div>
                    <div className="p-6 space-y-3 max-h-96 overflow-y-auto">
                      {filteredAlerts.length === 0 ? (
                        <div className="text-center py-8">
                          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-3" />
                          <p className="text-gray-400">No alerts match your search</p>
                        </div>
                      ) : (
                        filteredAlerts.map((alert) => (
                          <div key={alert.id} className={`border rounded-xl transition-all duration-200 ${getAlertStyles(alert.type)} ${
                            alert.resolved ? 'opacity-50' : ''
                          }`}>
                            <div 
                              className="p-4 cursor-pointer"
                              onClick={() => setExpandedAlert(expandedAlert === alert.id ? null : alert.id)}
                            >
                              <div className="flex items-start justify-between">
                                <div className="flex items-start space-x-3 flex-1">
                                  {getAlertIcon(alert.type)}
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center space-x-2 mb-1">
                                      <h3 className="font-bold text-white text-sm">{alert.title}</h3>
                                      <span className={getPriorityBadge(alert.priority)}>
                                        {alert.priority}
                                      </span>
                                    </div>
                                    <p className="text-sm text-gray-300 mb-2">{alert.message}</p>
                                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                                      <span className="flex items-center">
                                        <MapPin className="w-3 h-3 mr-1" />
                                        {alert.location}
                                      </span>
                                      <span className="flex items-center">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {alert.time}
                                      </span>
                                    </div>
                                  </div>
                                </div>
                                <div className="flex items-center space-x-2">
                                  {!alert.resolved && (
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        resolveAlert(alert.id);
                                      }}
                                      className="p-1 text-green-400 hover:bg-green-500/20 rounded-md transition-colors"
                                      title="Mark as resolved"
                                    >
                                      <CheckCircle className="w-4 h-4" />
                                    </button>
                                  )}
                                  {expandedAlert === alert.id ? (
                                    <ChevronDown className="w-4 h-4 text-gray-400" />
                                  ) : (
                                    <ChevronRight className="w-4 h-4 text-gray-400" />
                                  )}
                                </div>
                              </div>
                            </div>
                            
                            {expandedAlert === alert.id && (
                              <div className="px-4 pb-4 border-t border-gray-600/30 pt-3">
                                <div className="text-xs text-gray-400">
                                  <p className="mb-2"><strong className="text-gray-300">Quick Actions:</strong></p>
                                  <div className="space-y-2">
                                    <button className="w-full flex items-center space-x-2 px-3 py-2 bg-blue-500/20 text-blue-300 rounded-lg text-xs hover:bg-blue-500/30 transition-colors border border-blue-500/30">
                                      <Eye className="w-3 h-3" />
                                      <span>View Camera Feed</span>
                                    </button>
                                    <button className="w-full flex items-center space-x-2 px-3 py-2 bg-gray-700/50 text-gray-300 rounded-lg text-xs hover:bg-gray-600/50 transition-colors border border-gray-600/30">
                                      <BarChart3 className="w-3 h-3" />
                                      <span>Generate Report</span>
                                    </button>
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Enhanced Camera Details */}
                  {selectedCamera && (
                    <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50">
                      <div className="p-6 bg-gradient-to-r from-green-900/20 to-emerald-900/20 border-b border-gray-700/50">
                        <h2 className="text-xl font-bold text-white">Live Camera Feed</h2>
                      </div>
                      <div className="p-6">
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-lg font-bold text-white">{selectedCamera.name}</h3>
                              <p className="text-sm text-gray-400">{selectedCamera.zone} • {selectedCamera.quality}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              {selectedCamera.status === 'active' ? (
                                <Wifi className="w-4 h-4 text-green-400" />
                              ) : (
                                <WifiOff className="w-4 h-4 text-red-400" />
                              )}
                              <div className={`w-3 h-3 rounded-full ${
                                selectedCamera.status === 'active' ? 'bg-green-400 animate-pulse' :
                                selectedCamera.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                              }`}></div>
                              <span className="text-sm capitalize font-medium text-gray-300">
                                {selectedCamera.status}
                              </span>
                            </div>
                          </div>
                          
                          <div className="text-xs text-gray-500 flex items-center space-x-4">
                            <span>Last activity: {selectedCamera.lastSeen}</span>
                            <span>•</span>
                            <span>Recording: Active</span>
                          </div>
                          
                          <div className="relative group">
                            <div className="bg-gradient-to-br from-gray-700 to-gray-800 aspect-video rounded-xl flex items-center justify-center overflow-hidden border border-gray-600/30">
                              <div className="text-center">
                                <div className="relative">
                                  <Camera className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full animate-pulse flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                  </div>
                                </div>
                                <p className="text-sm text-gray-400 mb-2">Live Feed - {selectedCamera.quality}</p>
                                <div className="flex items-center justify-center space-x-2">
                                  <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></div>
                                  <span className="text-xs text-red-400">REC</span>
                                </div>
                              </div>
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all rounded-xl"></div>
                            <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-all">
                              <div className="flex items-center justify-center space-x-2">
                                <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                                  <Play className="w-4 h-4 text-white" />
                                </button>
                                <button className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors">
                                  <Pause className="w-4 h-4 text-white" />
                                </button>
                              </div>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3">
                            <button className="flex items-center justify-center space-x-2 p-3 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors border border-blue-500/30">
                              <Eye className="w-4 h-4" />
                              <span className="text-sm font-medium">Full Screen</span>
                            </button>
                            <button className="flex items-center justify-center space-x-2 p-3 bg-gray-700/50 text-gray-300 rounded-lg hover:bg-gray-600/50 transition-colors border border-gray-600/30">
                              <Settings className="w-4 h-4" />
                              <span className="text-sm font-medium">Configure</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Quick Actions with Dark Theme */}
                  <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50">
                    <div className="p-6 bg-gradient-to-r from-purple-900/20 to-pink-900/20 border-b border-gray-700/50">
                      <h2 className="text-xl font-bold text-white">System Controls</h2>
                    </div>
                    <div className="p-6 grid grid-cols-1 gap-3">
                      <button className="flex items-center space-x-3 p-4 rounded-xl border-2 border-dashed border-gray-600/50 hover:border-blue-400/50 hover:bg-blue-500/10 transition-all group">
                        <div className="p-2 bg-blue-500/20 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                          <Plus className="w-5 h-5 text-blue-400" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-bold text-white text-sm">Add Camera</h3>
                          <p className="text-xs text-gray-400">Install new monitoring point</p>
                        </div>
                      </button>
                      
                      <button className="flex items-center space-x-3 p-4 rounded-xl bg-gray-700/30 hover:bg-gray-600/50 transition-all group border border-gray-600/30">
                        <div className="p-2 bg-green-500/20 rounded-lg group-hover:bg-green-500/30 transition-colors">
                          <Users className="w-5 h-5 text-green-400" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-bold text-white text-sm">User Management</h3>
                          <p className="text-xs text-gray-400">Control access permissions</p>
                        </div>
                      </button>
                      
                      <button className="flex items-center space-x-3 p-4 rounded-xl bg-gray-700/30 hover:bg-gray-600/50 transition-all group border border-gray-600/30">
                        <div className="p-2 bg-purple-500/20 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                          <BarChart3 className="w-5 h-5 text-purple-400" />
                        </div>
                        <div className="text-left">
                          <h3 className="font-bold text-white text-sm">Analytics Report</h3>
                          <p className="text-xs text-gray-400">View detailed insights</p>
                        </div>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Camera Management Tab */}
          {activeTab === 'cameras' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cameras.map((camera) => (
                  <div key={camera.id} className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50 hover:shadow-2xl transition-all duration-300 group">
                    <div className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-white">{camera.name}</h3>
                        <div className={`w-3 h-3 rounded-full ${
                          camera.status === 'active' ? 'bg-green-400 animate-pulse' :
                          camera.status === 'warning' ? 'bg-yellow-400' : 'bg-red-400'
                        }`}></div>
                      </div>
                      
                      <div className="bg-gray-700/50 aspect-video rounded-lg flex items-center justify-center mb-4 border border-gray-600/30">
                        <Camera className="w-8 h-8 text-gray-400" />
                      </div>
                      
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between text-gray-400">
                          <span>Zone:</span>
                          <span className="text-blue-300">{camera.zone}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                          <span>Quality:</span>
                          <span className="text-purple-300">{camera.quality}</span>
                        </div>
                        <div className="flex justify-between text-gray-400">
                          <span>Last seen:</span>
                          <span className="text-gray-300">{camera.lastSeen}</span>
                        </div>
                      </div>
                      
                      <button 
                        onClick={() => setSelectedCamera(camera)}
                        className="w-full mt-4 p-2 bg-blue-500/20 text-blue-300 rounded-lg hover:bg-blue-500/30 transition-colors text-sm font-medium border border-blue-500/30"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Alerts Tab */}
          {activeTab === 'alerts' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl shadow-xl border border-gray-700/50">
                <div className="p-6 border-b border-gray-700/50">
                  <h2 className="text-2xl font-bold text-white mb-2">Alert Management</h2>
                  <p className="text-gray-400">Monitor and respond to security events</p>
                </div>
                <div className="p-6">
                  <div className="space-y-4">
                    {filteredAlerts.map((alert) => (
                      <div key={alert.id} className={`border rounded-xl p-6 transition-all duration-200 ${getAlertStyles(alert.type)}`}>
                        <div className="flex items-start justify-between">
                          <div className="flex items-start space-x-4 flex-1">
                            {getAlertIcon(alert.type)}
                            <div className="flex-1">
                              <div className="flex items-center space-x-3 mb-2">
                                <h3 className="font-bold text-white text-lg">{alert.title}</h3>
                                <span className={getPriorityBadge(alert.priority)}>
                                  {alert.priority} priority
                                </span>
                              </div>
                              <p className="text-gray-300 mb-3">{alert.message}</p>
                              <div className="flex items-center space-x-6 text-sm text-gray-400">
                                <span className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-2" />
                                  {alert.location}
                                </span>
                                <span className="flex items-center">
                                  <Clock className="w-4 h-4 mr-2" />
                                  {alert.time}
                                </span>
                                <span className="flex items-center">
                                  <Camera className="w-4 h-4 mr-2" />
                                  Camera {alert.cameraId}
                                </span>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => resolveAlert(alert.id)}
                              disabled={alert.resolved}
                              className="px-4 py-2 bg-green-500/20 text-green-300 rounded-lg hover:bg-green-500/30 transition-colors text-sm font-medium border border-green-500/30 disabled:opacity-50"
                            >
                              {alert.resolved ? 'Resolved' : 'Resolve'}
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}