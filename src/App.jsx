import { useState, useEffect } from 'react';
import { Battery, Wifi, MapPin, Zap, Clock, Settings, TrendingUp, Calendar, Play, Pause, Activity, Target, Wind, Droplets, Trash2 } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [droneStatus, setDroneStatus] = useState('charging');
  const [batteryLevel, setBatteryLevel] = useState(87);
  const [totalKills, setTotalKills] = useState(15847);
  const [isDrawingZone, setIsDrawingZone] = useState(false);
  const [zones, setZones] = useState([
    { id: 1, name: 'Zone A', points: [[100, 100], [300, 100], [300, 230], [100, 230]], color: '#3b82f6' },
    { id: 2, name: 'Zone B', points: [[400, 200], [550, 200], [550, 400], [400, 400]], color: '#8b5cf6' },
    { id: 3, name: 'Zone C', points: [[150, 320], [420, 320], [420, 470], [150, 470]], color: '#ec4899' },
    { id: 4, name: 'Zone D', points: [[560, 380], [650, 380], [650, 560], [560, 560]], color: '#10b981' }
  ]);
  const [currentDrawing, setCurrentDrawing] = useState([]);
  const [flightSchedule, setFlightSchedule] = useState([
    { id: 1, time: '06:00', duration: 45, active: true },
    { id: 2, time: '19:00', duration: 60, active: true },
    { id: 3, time: '22:00', duration: 30, active: false }
  ]);

  const weeklyData = [
    { day: 'Mon', kills: 2340 },
    { day: 'Tue', kills: 2180 },
    { day: 'Wed', kills: 2890 },
    { day: 'Thu', kills: 2560 },
    { day: 'Fri', kills: 2720 },
    { day: 'Sat', kills: 1890 },
    { day: 'Sun', kills: 1267 }
  ];

  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i}h`,
    kills: Math.floor(Math.random() * 300 + 100)
  }));

  const zoneData = [
    { name: 'Zone A', value: 4200, color: '#3b82f6' },
    { name: 'Zone B', value: 3800, color: '#8b5cf6' },
    { name: 'Zone C', value: 5200, color: '#ec4899' },
    { name: 'Zone D', value: 2647, color: '#10b981' }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setBatteryLevel(prev => {
        if (droneStatus === 'charging') return Math.min(100, prev + 0.5);
        if (droneStatus === 'flying') return Math.max(0, prev - 0.3);
        return prev;
      });
      
      if (droneStatus === 'flying') {
        setTotalKills(prev => prev + Math.floor(Math.random() * 3));
      }
    }, 2000);

    return () => clearInterval(interval);
  }, [droneStatus]);

  const handleMapClick = (e) => {
    if (!isDrawingZone) return;
    
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    setCurrentDrawing(prev => [...prev, [x, y]]);
  };

  const finishDrawing = () => {
    if (currentDrawing.length >= 3) {
      const newZone = {
        id: zones.length + 1,
        name: `Zone ${String.fromCharCode(65 + zones.length)}`,
        points: currentDrawing,
        color: ['#f59e0b', '#ef4444', '#06b6d4', '#8b5cf6'][zones.length % 4]
      };
      setZones([...zones, newZone]);
    }
    setCurrentDrawing([]);
    setIsDrawingZone(false);
  };

  const deleteZone = (id) => {
    setZones(zones.filter(z => z.id !== id));
  };

  const StatusIndicator = ({ status }) => {
    const statusConfig = {
      flying: { color: 'bg-green-500', text: 'Flying', icon: Activity },
      charging: { color: 'bg-blue-500', text: 'Charging', icon: Battery },
      standby: { color: 'bg-yellow-500', text: 'Standby', icon: Pause }
    };
    
    const config = statusConfig[status];
    const Icon = config.icon;
    
    return (
      <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-lg">
        <div className={`${config.color} w-3 h-3 rounded-full animate-pulse`}></div>
        <span className="text-gray-300 text-sm font-medium">{config.text}</span>
        <Icon className="w-4 h-4 text-gray-400" />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-blue-950 to-purple-950 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-900/80 to-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 mb-6 shadow-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-purple-500/50 animate-pulse">
                <Zap className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  MosquitoGuard Station
                </h1>
                <p className="text-gray-400 text-sm font-medium">Autonomous Control System v2.4.1</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <StatusIndicator status={droneStatus} />
              <button
                onClick={() => setDroneStatus(droneStatus === 'flying' ? 'standby' : 'flying')}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg ${
                  droneStatus === 'flying' 
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-red-500/50' 
                    : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-green-500/50'
                }`}
              >
                {droneStatus === 'flying' ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                {droneStatus === 'flying' ? 'Stop Mission' : 'Start Mission'}
              </button>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-3 mb-6 shadow-xl">
          <div className="grid grid-cols-4 gap-3">
            {[
              { id: 'dashboard', label: 'Dashboard', icon: Activity, gradient: 'from-blue-500 to-cyan-500' },
              { id: 'map', label: 'Map', icon: MapPin, gradient: 'from-purple-500 to-pink-500' },
              { id: 'schedule', label: 'Schedule', icon: Calendar, gradient: 'from-pink-500 to-rose-500' },
              { id: 'settings', label: 'Settings', icon: Settings, gradient: 'from-emerald-500 to-teal-500' }
            ].map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`group relative px-6 py-4 rounded-xl font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${
                    activeTab === tab.id
                      ? `bg-gradient-to-r ${tab.gradient} text-white shadow-lg`
                      : 'bg-gray-800/40 text-gray-400 hover:text-white hover:bg-gray-800/60'
                  }`}
                >
                  <Icon className={`w-5 h-5 transition-transform duration-300 ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span>{tab.label}</span>
                  {activeTab === tab.id && (
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-12 h-1 bg-white rounded-full"></div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dashboard Tab */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid grid-cols-4 gap-4">
              <div className="group bg-gradient-to-br from-blue-900/50 to-blue-950/30 backdrop-blur-xl border border-blue-800/30 rounded-2xl p-6 hover:border-blue-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/20 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Target className="w-6 h-6 text-blue-400" />
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                    batteryLevel > 60 ? 'bg-green-500/20 text-green-400' :
                    batteryLevel > 30 ? 'bg-yellow-500/20 text-yellow-400' :
                    'bg-red-500/20 text-red-400'
                  }`}>
                    {Math.round(batteryLevel)}%
                  </div>
                </div>
                <div className="text-4xl font-bold text-white mb-1">{Math.round(batteryLevel)}%</div>
                <div className="text-sm text-gray-400 font-medium">Battery Level</div>
                <div className="mt-4 bg-gray-800/50 rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-500 via-cyan-400 to-blue-500 h-full transition-all duration-500 shadow-lg shadow-blue-500/50"
                    style={{ width: `${batteryLevel}%` }}
                  ></div>
                </div>
              </div>

              <div className="group bg-gradient-to-br from-purple-900/50 to-purple-950/30 backdrop-blur-xl border border-purple-800/30 rounded-2xl p-6 hover:border-purple-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/20 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-purple-500/20 rounded-lg">
                    <Zap className="w-6 h-6 text-purple-400" />
                  </div>
                  <TrendingUp className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-1">{totalKills.toLocaleString()}</div>
                <div className="text-sm text-gray-400 font-medium">Mosquitoes Eliminated</div>
                <div className="text-xs text-green-400 mt-2 font-semibold">+247 today</div>
              </div>

              <div className="group bg-gradient-to-br from-pink-900/50 to-pink-950/30 backdrop-blur-xl border border-pink-800/30 rounded-2xl p-6 hover:border-pink-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-pink-500/20 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-pink-500/20 rounded-lg">
                    <Clock className="w-6 h-6 text-pink-400" />
                  </div>
                  <div className="px-3 py-1 bg-pink-500/20 rounded-full text-xs font-bold text-pink-400">
                    Active
                  </div>
                </div>
                <div className="text-4xl font-bold text-white mb-1">2h 15m</div>
                <div className="text-sm text-gray-400 font-medium">Total Flight Time</div>
                <div className="text-xs text-gray-500 mt-2 font-semibold">Next flight: 19:00</div>
              </div>

              <div className="group bg-gradient-to-br from-green-900/50 to-green-950/30 backdrop-blur-xl border border-green-800/30 rounded-2xl p-6 hover:border-green-600/50 transition-all duration-300 hover:shadow-xl hover:shadow-green-500/20 hover:-translate-y-1">
                <div className="flex items-center justify-between mb-3">
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <MapPin className="w-6 h-6 text-green-400" />
                  </div>
                  <Activity className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-4xl font-bold text-white mb-1">4</div>
                <div className="text-sm text-gray-400 font-medium">Configured Zones</div>
                <div className="text-xs text-gray-500 mt-2 font-semibold">2.5 hectares</div>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-blue-400" />
                  Weekly Eliminations
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="colorKills" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="day" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                      labelStyle={{ color: '#f3f4f6' }}
                    />
                    <Area type="monotone" dataKey="kills" stroke="#3b82f6" fillOpacity={1} fill="url(#colorKills)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                  <Target className="w-5 h-5 text-purple-400" />
                  Distribution by Zone
                </h3>
                <ResponsiveContainer width="100%" height={200}>
                  <PieChart>
                    <Pie
                      data={zoneData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {zoneData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {zoneData.map((zone, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: zone.color }}></div>
                      <span className="text-xs text-gray-400 font-medium">{zone.name}: {zone.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Weather */}
            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">Flight Conditions</h3>
              <div className="grid grid-cols-4 gap-6">
                <div className="flex items-center gap-3 bg-gray-800/40 rounded-xl p-4">
                  <div className="p-3 bg-cyan-500/20 rounded-lg">
                    <Wind className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Wind</div>
                    <div className="text-white font-bold text-lg">12 km/h</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-800/40 rounded-xl p-4">
                  <div className="p-3 bg-blue-500/20 rounded-lg">
                    <Droplets className="w-6 h-6 text-blue-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Humidity</div>
                    <div className="text-white font-bold text-lg">68%</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-800/40 rounded-xl p-4">
                  <div className="p-3 bg-yellow-500/20 rounded-lg">
                    <Activity className="w-6 h-6 text-yellow-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Temperature</div>
                    <div className="text-white font-bold text-lg">24°C</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 bg-gray-800/40 rounded-xl p-4">
                  <div className="p-3 bg-green-500/20 rounded-lg">
                    <Target className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-medium">Status</div>
                    <div className="text-green-400 font-bold text-lg">Optimal</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Map Tab */}
        {activeTab === 'map' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-white">Zone Configuration</h2>
                <p className="text-sm text-gray-400 mt-1">Click on the satellite image to define flight zones</p>
              </div>
              <div className="flex gap-3">
                {isDrawingZone && currentDrawing.length > 0 && (
                  <button
                    onClick={finishDrawing}
                    className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-all shadow-lg"
                  >
                    Finish Zone
                  </button>
                )}
                <button
                  onClick={() => {
                    if (isDrawingZone) {
                      setCurrentDrawing([]);
                    }
                    setIsDrawingZone(!isDrawingZone);
                  }}
                  className={`px-4 py-2 rounded-lg font-medium transition-all shadow-lg ${
                    isDrawingZone 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'bg-blue-500 hover:bg-blue-600 text-white'
                  }`}
                >
                  {isDrawingZone ? 'Cancel Drawing' : '+ Draw New Zone'}
                </button>
              </div>
            </div>
            
            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-4 shadow-xl">
              <div 
                className="relative w-full h-[600px] rounded-xl overflow-hidden cursor-crosshair"
                style={{
                  backgroundImage: 'url(https://api.mapbox.com/styles/v1/mapbox/satellite-v9/static/2.3522,48.8566,17,0/1200x600@2x?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
                onClick={handleMapClick}
              >
                {/* Overlay for better visibility */}
                <div className="absolute inset-0 bg-black/20"></div>

                {/* Existing zones */}
                {zones.map(zone => (
                  <svg key={zone.id} className="absolute inset-0 w-full h-full pointer-events-none">
                    <polygon
                      points={zone.points.map(p => p.join(',')).join(' ')}
                      fill={zone.color}
                      fillOpacity="0.3"
                      stroke={zone.color}
                      strokeWidth="3"
                    />
                  </svg>
                ))}

                {/* Zone labels and delete buttons */}
                {zones.map(zone => {
                  const centerX = zone.points.reduce((sum, p) => sum + p[0], 0) / zone.points.length;
                  const centerY = zone.points.reduce((sum, p) => sum + p[1], 0) / zone.points.length;
                  return (
                    <div
                      key={`label-${zone.id}`}
                      className="absolute group"
                      style={{ left: centerX, top: centerY, transform: 'translate(-50%, -50%)' }}
                    >
                      <div className="bg-gray-900/90 backdrop-blur px-3 py-2 rounded-lg shadow-lg flex items-center gap-2 pointer-events-auto">
                        <span className="text-white font-bold text-sm">{zone.name}</span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteZone(zone.id);
                          }}
                          className="p-1 hover:bg-red-500/20 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-400" />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Current drawing */}
                {currentDrawing.length > 0 && (
                  <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <polyline
                      points={currentDrawing.map(p => p.join(',')).join(' ')}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="3"
                      strokeDasharray="5,5"
                    />
                    {currentDrawing.map((point, i) => (
                      <circle key={i} cx={point[0]} cy={point[1]} r="5" fill="#f59e0b" />
                    ))}
                  </svg>
                )}

                {/* Drone position */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <div className="relative">
                    <div className="w-6 h-6 bg-cyan-400 rounded-full shadow-lg shadow-cyan-400/50 animate-pulse"></div>
                    <div className="absolute inset-0 w-6 h-6 bg-cyan-400 rounded-full animate-ping"></div>
                  </div>
                </div>

                {isDrawingZone && (
                  <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-blue-500 text-white px-6 py-3 rounded-lg shadow-xl font-semibold pointer-events-none">
                    Click to add zone corners
                  </div>
                )}
              </div>
            </div>

            {/* Zone list */}
            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">Active Zones ({zones.length})</h3>
              <div className="grid grid-cols-4 gap-3">
                {zones.map(zone => (
                  <div key={zone.id} className="bg-gray-800/40 rounded-xl p-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: zone.color }}></div>
                      <span className="text-white font-semibold">{zone.name}</span>
                    </div>
                    <button
                      onClick={() => deleteZone(zone.id)}
                      className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Schedule Tab */}
        {activeTab === 'schedule' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-white">Flight Scheduling</h2>
              <button className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold shadow-lg">
                + New Flight
              </button>
            </div>

            <div className="space-y-3">
              {flightSchedule.map(schedule => (
                <div key={schedule.id} className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 hover:border-gray-700/50 transition-all shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${
                        schedule.active ? 'bg-blue-500/20' : 'bg-gray-700/20'
                      }`}>
                        <Clock className={`w-7 h-7 ${schedule.active ? 'text-blue-400' : 'text-gray-500'}`} />
                      </div>
                      <div>
                        <div className="text-white font-bold text-xl">{schedule.time}</div>
                        <div className="text-gray-400 text-sm font-medium">Duration: {schedule.duration} minutes</div>
                      </div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={schedule.active}
                        onChange={() => {
                          setFlightSchedule(prev => prev.map(s => 
                            s.id === schedule.id ? { ...s, active: !s.active } : s
                          ));
                        }}
                        className="sr-only peer"
                      />
                      <div className="w-14 h-7 bg-gray-700 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-blue-500 shadow-lg"></div>
                    </label>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">24h Activity</h3>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="hour" stroke="#9ca3af" />
                  <YAxis stroke="#9ca3af" />
                  <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151', borderRadius: '8px' }} />
                  <Bar dataKey="kills" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white mb-2">Settings</h2>

            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <Wifi className="w-5 h-5 text-blue-400" />
                Network Connection
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-800/40 rounded-xl">
                  <div>
                    <div className="text-white font-semibold">WiFi</div>
                    <div className="text-sm text-gray-400">DroneStation_5G</div>
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs font-bold bg-green-500/20 text-green-400">
                    Connected
                  </div>
                </div>
                <button className="w-full px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-xl font-semibold transition-all shadow-lg">
                  Change Network
                </button>
              </div>
            </div>

            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">System Updates</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-800/40 rounded-xl">
                  <div>
                    <div className="text-white font-semibold">System Version</div>
                    <div className="text-sm text-gray-400">v2.4.1</div>
                  </div>
                  <button className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-all shadow-lg">
                    Check Updates
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-800/40 rounded-xl">
                  <div>
                    <div className="text-white font-semibold">Drone Firmware</div>
                    <div className="text-sm text-gray-400">v1.8.3</div>
                  </div>
                  <div className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold">
                    Up to date
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">Drone Parameters</h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400 font-medium">Flight Altitude</label>
                    <span className="text-sm text-white font-semibold">5m</span>
                  </div>
                  <input 
                    type="range" 
                    min="2" 
                    max="10" 
                    defaultValue="5"
                    className="w-full h-2 bg-gray-700 rounded-lg cursor-pointer accent-blue-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1 font-medium">
                    <span>2m</span>
                    <span>10m</span>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm text-gray-400 font-medium">Detection Sensitivity</label>
                    <span className="text-sm text-white font-semibold">7</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="10" 
                    defaultValue="7"
                    className="w-full h-2 bg-gray-700 rounded-lg cursor-pointer accent-purple-500"
                  />
                  <div className="flex justify-between text-xs text-gray-500 mt-1 font-medium">
                    <span>Min</span>
                    <span>Max</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-800/50 rounded-2xl p-6 shadow-xl">
              <h3 className="text-lg font-bold text-white mb-4">Actions</h3>
              <div className="grid grid-cols-2 gap-3">
                <button className="px-4 py-3 bg-yellow-500 hover:bg-yellow-600 text-white rounded-xl font-semibold transition-all shadow-lg">
                  Reset Statistics
                </button>
                <button className="px-4 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-semibold transition-all shadow-lg">
                  Calibrate Drone
                </button>
                <button className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-semibold transition-all shadow-lg">
                  Export Data
                </button>
                <button className="px-4 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-semibold transition-all shadow-lg">
                  Maintenance Mode
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-gray-400">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-lg shadow-green-500/50"></div>
                <span className="font-medium">System Operational</span>
              </div>
              <div className="text-gray-500 font-medium">Last sync: 2 min ago</div>
            </div>
            <div className="text-gray-500 font-medium">© 2025 MosquitoGuard - v2.4.1</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;