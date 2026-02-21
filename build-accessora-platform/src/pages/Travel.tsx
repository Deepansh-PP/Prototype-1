import { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import {
  MapPin, Navigation, AlertTriangle, Star,
  Phone, Clock, ChevronDown,
  Accessibility, Train, Car, CheckCircle2,
  Bell, Shield, Zap, Eye, Volume2,
  ArrowRight, Filter
} from 'lucide-react';

const routes = [
  {
    id: 1, type: 'Most Accessible',
    from: 'Connaught Place', to: 'Cyber Hub, Gurugram',
    duration: '55 min', transfers: 1, cost: '₹60',
    accessibility: 98, steps: [
      { mode: 'Metro', detail: 'Yellow Line → Rapid Metro', duration: '40 min', accessible: true },
      { mode: 'Auto', detail: 'Accessible auto-rickshaw', duration: '15 min', accessible: true },
    ],
    features: ['Lift at all stations', 'Ramp access', 'Audio announcements', 'Priority seating'],
    crowdLevel: 'Medium',
  },
  {
    id: 2, type: 'Fastest',
    from: 'Connaught Place', to: 'Cyber Hub, Gurugram',
    duration: '35 min', transfers: 0, cost: '₹450',
    accessibility: 75, steps: [
      { mode: 'Cab', detail: 'Uber/Ola Accessible', duration: '35 min', accessible: true },
    ],
    features: ['Door-to-door', 'Wheelchair accessible vehicle option'],
    crowdLevel: 'Low',
  },
  {
    id: 3, type: 'Least Walking',
    from: 'Connaught Place', to: 'Cyber Hub, Gurugram',
    duration: '50 min', transfers: 1, cost: '₹120',
    accessibility: 92, steps: [
      { mode: 'Metro', detail: 'Yellow Line (Lift exit)', duration: '35 min', accessible: true },
      { mode: 'Wheelchair Taxi', detail: 'Pre-booked accessible taxi', duration: '15 min', accessible: true },
    ],
    features: ['Minimal walking', 'Pre-booked assistance', 'Lift at all stations'],
    crowdLevel: 'Medium',
  },
];

const stations = [
  { name: 'Rajiv Chowk', lift: 'working', escalator: 'working', ramp: true, toilet: true, staff: true, lastUpdated: '10 min ago' },
  { name: 'AIIMS', lift: 'working', escalator: 'broken', ramp: true, toilet: true, staff: true, lastUpdated: '25 min ago' },
  { name: 'Kashmere Gate', lift: 'intermittent', escalator: 'working', ramp: true, toilet: false, staff: true, lastUpdated: '1 hr ago' },
  { name: 'Huda City Centre', lift: 'working', escalator: 'working', ramp: true, toilet: true, staff: false, lastUpdated: '45 min ago' },
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'working': return 'bg-success';
    case 'broken': return 'bg-error';
    case 'intermittent': return 'bg-warning';
    default: return 'bg-gray-400';
  }
};

const getStatusLabel = (status: string) => {
  switch (status) {
    case 'working': return 'Working';
    case 'broken': return 'Out of Order';
    case 'intermittent': return 'Intermittent';
    default: return 'Unknown';
  }
};

export default function Travel() {
  const { settings } = useAccessibility();
  const isDark = settings.darkMode;
  const bgCard = isDark ? 'bg-surface-card-dark' : 'bg-white';
  const textPrimary = isDark ? 'text-white' : 'text-text-primary';
  const textSecondary = isDark ? 'text-gray-300' : 'text-text-secondary';
  const borderColor = isDark ? 'border-border-dark' : 'border-border';
  const bgMuted = isDark ? 'bg-gray-800' : 'bg-gray-50';

  const [activeTab, setActiveTab] = useState<'routes' | 'stations' | 'firstlast' | 'sos'>('routes');
  const [fromLocation, setFromLocation] = useState('Connaught Place');
  const [toLocation, setToLocation] = useState('Cyber Hub, Gurugram');
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    wheelchair: true,
    stepFree: true,
    toilet: false,
    guideDog: false,
    audio: true,
  });
  const [expandedRoute, setExpandedRoute] = useState<number | null>(1);
  const [sosActive, setSosActive] = useState(false);

  const toggleFilter = (key: keyof typeof filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent to-accent-light p-8 text-white">
        <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <h1 className="text-3xl font-bold mb-2 relative z-10">Transport Navigator</h1>
        <p className="text-lg opacity-90 max-w-2xl relative z-10" style={{ lineHeight: '1.8' }}>
          Wheelchair-friendly routes with real-time infrastructure data. Travel with confidence.
        </p>
      </section>

      {/* Tabs */}
      <div className="flex gap-2 flex-wrap" role="tablist" aria-label="Transport sections">
        {[
          { id: 'routes' as const, label: 'Route Planner', icon: Navigation },
          { id: 'stations' as const, label: 'Station Info', icon: Train },
          { id: 'firstlast' as const, label: 'First/Last Mile', icon: Car },
          { id: 'sos' as const, label: 'Emergency SOS', icon: AlertTriangle },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`px-5 py-3 rounded-xl font-semibold flex items-center gap-2 transition-colors ${
                activeTab === tab.id
                  ? tab.id === 'sos' ? 'bg-error text-white' : 'bg-accent text-white'
                  : `${bgCard} ${textPrimary} border ${borderColor} hover:border-accent`
              }`}
            >
              <Icon className="w-5 h-5" /> {tab.label}
            </button>
          );
        })}
      </div>

      {/* Routes Tab */}
      {activeTab === 'routes' && (
        <div className="space-y-5">
          {/* Location Input */}
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-5`}>
            <div className="space-y-3">
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 ${borderColor} ${bgMuted} focus-within:border-accent`}>
                <div className="w-3 h-3 rounded-full bg-success shrink-0" />
                <input
                  type="text"
                  value={fromLocation}
                  onChange={e => setFromLocation(e.target.value)}
                  placeholder="From..."
                  className={`flex-1 bg-transparent outline-none text-lg ${textPrimary}`}
                  aria-label="Starting location"
                />
              </div>
              <div className={`flex items-center gap-3 px-4 py-3 rounded-xl border-2 ${borderColor} ${bgMuted} focus-within:border-accent`}>
                <div className="w-3 h-3 rounded-full bg-error shrink-0" />
                <input
                  type="text"
                  value={toLocation}
                  onChange={e => setToLocation(e.target.value)}
                  placeholder="To..."
                  className={`flex-1 bg-transparent outline-none text-lg ${textPrimary}`}
                  aria-label="Destination"
                />
              </div>
            </div>

            {/* Accessibility Filters */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`mt-3 text-sm font-semibold text-accent flex items-center gap-1`}
              aria-expanded={showFilters}
            >
              <Filter className="w-4 h-4" /> Accessibility Filters <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
            </button>

            {showFilters && (
              <div className={`mt-3 p-4 rounded-xl ${bgMuted} space-y-3`}>
                {[
                  { key: 'wheelchair' as const, label: 'Wheelchair accessible only', icon: Accessibility },
                  { key: 'stepFree' as const, label: 'Step-free access required', icon: ArrowRight },
                  { key: 'toilet' as const, label: 'Accessible toilet en route', icon: MapPin },
                  { key: 'guideDog' as const, label: 'Guide dog friendly', icon: Eye },
                  { key: 'audio' as const, label: 'Audio announcements available', icon: Volume2 },
                ].map(filter => {
                  const Icon = filter.icon;
                  return (
                    <div key={filter.key} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${textSecondary}`} />
                        <span className={`font-medium ${textPrimary}`}>{filter.label}</span>
                      </div>
                      <button
                        onClick={() => toggleFilter(filter.key)}
                        className={`w-12 h-7 rounded-full transition-colors relative ${filters[filter.key] ? 'bg-accent' : isDark ? 'bg-gray-600' : 'bg-gray-300'}`}
                        role="switch"
                        aria-checked={filters[filter.key]}
                        aria-label={filter.label}
                      >
                        <span className={`absolute top-1 w-5 h-5 rounded-full bg-white transition-transform shadow ${filters[filter.key] ? 'translate-x-6' : 'translate-x-1'}`} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Route Cards */}
          {routes.map(route => {
            const isExpanded = expandedRoute === route.id;
            return (
              <article key={route.id} className={`${bgCard} rounded-2xl border ${borderColor} overflow-hidden card-hover`}>
                <button
                  onClick={() => setExpandedRoute(isExpanded ? null : route.id)}
                  className="w-full p-5 text-left"
                  aria-expanded={isExpanded}
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`px-3 py-1 rounded-lg text-sm font-bold ${
                          route.type === 'Most Accessible' ? 'bg-accent/20 text-accent' :
                          route.type === 'Fastest' ? 'bg-secondary/20 text-secondary' :
                          'bg-primary/20 text-primary'
                        }`}>
                          {route.type}
                        </span>
                        <span className={`text-sm ${textSecondary}`}>
                          Crowd: {route.crowdLevel}
                        </span>
                      </div>
                      <p className={`text-xl font-bold ${textPrimary}`}>{route.duration}</p>
                      <p className={`text-sm ${textSecondary}`}>
                        {route.transfers} transfer{route.transfers !== 1 ? 's' : ''} · {route.cost}
                      </p>
                    </div>
                    <div className="text-center shrink-0">
                      <div className={`text-2xl font-bold ${route.accessibility >= 90 ? 'text-success' : 'text-warning'}`}>
                        {route.accessibility}%
                      </div>
                      <p className={`text-xs ${textSecondary}`}>Accessible</p>
                    </div>
                  </div>

                  {/* Quick step summary */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {route.steps.map((step, i) => (
                      <span key={i} className="flex items-center gap-1">
                        {i > 0 && <ArrowRight className={`w-3 h-3 ${textSecondary}`} />}
                        <span className={`px-3 py-1 rounded-lg text-sm font-medium ${isDark ? 'bg-gray-700' : 'bg-gray-100'} ${textPrimary}`}>
                          {step.mode === 'Metro' ? '🚇' : step.mode === 'Auto' ? '🛺' : step.mode === 'Cab' ? '🚗' : '♿'} {step.mode}
                        </span>
                      </span>
                    ))}
                  </div>
                </button>

                {isExpanded && (
                  <div className={`px-5 pb-5 border-t ${borderColor} pt-4 space-y-4`}>
                    {/* Detailed Steps */}
                    <div className="space-y-3">
                      {route.steps.map((step, i) => (
                        <div key={i} className={`p-3 rounded-xl ${bgMuted} flex items-center gap-4`}>
                          <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 ${
                            step.accessible ? 'bg-success/20' : 'bg-warning/20'
                          }`}>
                            {step.mode === 'Metro' ? <Train className="w-5 h-5 text-success" /> :
                             step.mode === 'Auto' || step.mode === 'Cab' ? <Car className="w-5 h-5 text-success" /> :
                             <Accessibility className="w-5 h-5 text-success" />}
                          </div>
                          <div className="flex-1">
                            <p className={`font-semibold ${textPrimary}`}>{step.mode}</p>
                            <p className={`text-sm ${textSecondary}`}>{step.detail} · {step.duration}</p>
                          </div>
                          {step.accessible && <CheckCircle2 className="w-5 h-5 text-success shrink-0" />}
                        </div>
                      ))}
                    </div>

                    {/* Features */}
                    <div>
                      <p className={`font-semibold mb-2 ${textPrimary}`}>Accessibility Features</p>
                      <div className="flex flex-wrap gap-2">
                        {route.features.map(feature => (
                          <span key={feature} className="px-3 py-1 rounded-lg bg-accent/20 text-accent text-sm font-medium flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> {feature}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button className="px-6 py-3 rounded-xl bg-accent text-white font-semibold flex items-center gap-2 hover:bg-accent-light transition-colors">
                        <Navigation className="w-5 h-5" /> Start Navigation
                      </button>
                      <button className={`px-6 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                        <Bell className="w-5 h-5" /> Subscribe to Alerts
                      </button>
                      <button className={`px-6 py-3 rounded-xl border ${borderColor} ${textPrimary} font-semibold flex items-center gap-2`}>
                        <Phone className="w-5 h-5" /> Pre-book Assistance
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* Stations Tab */}
      {activeTab === 'stations' && (
        <div className="space-y-5">
          <div className={`p-4 rounded-xl ${bgMuted} flex items-center gap-6 flex-wrap`}>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-success" /> Working</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-warning" /> Intermittent</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-error" /> Out of Order</span>
            <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-gray-400" /> Unknown</span>
          </div>

          {stations.map((station, i) => (
            <article key={i} className={`${bgCard} rounded-2xl border ${borderColor} p-5`}>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h4 className={`text-xl font-bold ${textPrimary}`}>{station.name}</h4>
                  <p className={`text-sm ${textSecondary}`}>
                    <Clock className="w-3 h-3 inline mr-1" /> Updated {station.lastUpdated}
                  </p>
                </div>
                <button className="px-4 py-2 rounded-lg bg-accent/10 text-accent font-semibold text-sm flex items-center gap-1">
                  <Navigation className="w-4 h-4" /> Navigate
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
                <div className={`p-3 rounded-xl ${bgMuted} text-center`}>
                  <span className={`w-3 h-3 rounded-full ${getStatusColor(station.lift)} inline-block mb-1`} />
                  <p className={`text-sm font-semibold ${textPrimary}`}>Lift</p>
                  <p className={`text-xs ${textSecondary}`}>{getStatusLabel(station.lift)}</p>
                </div>
                <div className={`p-3 rounded-xl ${bgMuted} text-center`}>
                  <span className={`w-3 h-3 rounded-full ${getStatusColor(station.escalator)} inline-block mb-1`} />
                  <p className={`text-sm font-semibold ${textPrimary}`}>Escalator</p>
                  <p className={`text-xs ${textSecondary}`}>{getStatusLabel(station.escalator)}</p>
                </div>
                <div className={`p-3 rounded-xl ${bgMuted} text-center`}>
                  <span className={`w-3 h-3 rounded-full ${station.ramp ? 'bg-success' : 'bg-error'} inline-block mb-1`} />
                  <p className={`text-sm font-semibold ${textPrimary}`}>Ramp</p>
                  <p className={`text-xs ${textSecondary}`}>{station.ramp ? 'Available' : 'None'}</p>
                </div>
                <div className={`p-3 rounded-xl ${bgMuted} text-center`}>
                  <span className={`w-3 h-3 rounded-full ${station.toilet ? 'bg-success' : 'bg-error'} inline-block mb-1`} />
                  <p className={`text-sm font-semibold ${textPrimary}`}>Toilet</p>
                  <p className={`text-xs ${textSecondary}`}>{station.toilet ? 'Accessible' : 'None'}</p>
                </div>
                <div className={`p-3 rounded-xl ${bgMuted} text-center`}>
                  <span className={`w-3 h-3 rounded-full ${station.staff ? 'bg-success' : 'bg-warning'} inline-block mb-1`} />
                  <p className={`text-sm font-semibold ${textPrimary}`}>Staff</p>
                  <p className={`text-xs ${textSecondary}`}>{station.staff ? 'Available' : 'Limited'}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button className={`px-4 py-2 rounded-lg border ${borderColor} ${textPrimary} font-semibold text-sm flex items-center gap-1`}>
                  <AlertTriangle className="w-4 h-4" /> Report Status
                </button>
                <button className={`px-4 py-2 rounded-lg border ${borderColor} ${textPrimary} font-semibold text-sm flex items-center gap-1`}>
                  <Bell className="w-4 h-4" /> Subscribe to Alerts
                </button>
                {station.staff && (
                  <button className="px-4 py-2 rounded-lg bg-accent/10 text-accent font-semibold text-sm flex items-center gap-1">
                    <Phone className="w-4 h-4" /> Pre-book Assistance
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      )}

      {/* First/Last Mile Tab */}
      {activeTab === 'firstlast' && (
        <div className="space-y-5">
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6`}>
            <h3 className={`text-2xl font-bold mb-6 ${textPrimary}`}>First/Last Mile Solutions</h3>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {[
                { name: 'Uber Access', type: 'Wheelchair Van', eta: '8 min', cost: '₹180', rating: 4.7, accessible: true },
                { name: 'Ola Accessible', type: 'Accessible Sedan', eta: '5 min', cost: '₹150', rating: 4.5, accessible: true },
                { name: 'Wheelchair Taxi', type: 'Dedicated Service', eta: '15 min', cost: '₹200', rating: 4.9, accessible: true },
              ].map((option, i) => (
                <div key={i} className={`p-4 rounded-xl ${bgMuted} card-hover`}>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className={`font-bold ${textPrimary}`}>{option.name}</h4>
                    {option.accessible && <Accessibility className="w-5 h-5 text-success" />}
                  </div>
                  <p className={`text-sm ${textSecondary} mb-2`}>{option.type}</p>
                  <div className={`flex items-center gap-3 text-sm ${textSecondary} mb-3`}>
                    <span><Clock className="w-3 h-3 inline mr-1" />{option.eta}</span>
                    <span className="font-bold text-accent">{option.cost}</span>
                    <span><Star className="w-3 h-3 inline mr-1 text-warning fill-warning" />{option.rating}</span>
                  </div>
                  <button className="w-full py-3 rounded-xl bg-accent text-white font-semibold hover:bg-accent-light transition-colors">
                    Book Now
                  </button>
                </div>
              ))}
            </div>

            <button className={`w-full py-4 rounded-xl border-2 border-dashed ${borderColor} ${textSecondary} font-semibold hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2`}>
              <Zap className="w-5 h-5" /> I Need Help at Pickup
            </button>
            <p className={`text-sm mt-2 ${textSecondary} text-center`}>
              Alerts your driver about your accessibility requirements automatically.
            </p>
          </div>
        </div>
      )}

      {/* SOS Tab */}
      {activeTab === 'sos' && (
        <div className="space-y-6">
          <div className={`${bgCard} rounded-2xl border ${borderColor} p-6 text-center`}>
            <h3 className={`text-2xl font-bold mb-4 ${textPrimary}`}>Emergency SOS System</h3>
            <p className={`${textSecondary} mb-8 max-w-lg mx-auto`}>
              In case of emergency, press the SOS button below. Your pre-set emergency contact and local disability helpline will be notified with your location and accessibility needs.
            </p>

            {!sosActive ? (
              <div className="space-y-6">
                <button
                  onClick={() => setSosActive(true)}
                  className="relative w-40 h-40 mx-auto rounded-full bg-error text-white font-bold text-2xl hover:bg-error/90 transition-colors shadow-2xl shadow-error/30 flex items-center justify-center"
                  aria-label="Activate Emergency SOS"
                >
                  <span className="absolute inset-0 rounded-full animate-ping bg-error/30" />
                  <span className="relative z-10 flex flex-col items-center">
                    <AlertTriangle className="w-12 h-12 mb-2" />
                    SOS
                  </span>
                </button>

                <div className={`max-w-md mx-auto text-left p-4 rounded-xl ${bgMuted}`}>
                  <p className={`font-bold mb-3 ${textPrimary}`}>Other ways to activate SOS:</p>
                  <ul className={`space-y-2 ${textSecondary}`}>
                    <li className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded bg-error/20 text-error flex items-center justify-center text-xs font-bold">1</span>
                      Press Volume Up button 3 times
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded bg-error/20 text-error flex items-center justify-center text-xs font-bold">2</span>
                      Triple-tap anywhere on screen
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded bg-error/20 text-error flex items-center justify-center text-xs font-bold">3</span>
                      Say "Accessora Emergency"
                    </li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="w-40 h-40 mx-auto rounded-full bg-error/10 border-4 border-error flex items-center justify-center">
                  <div className="text-center">
                    <AlertTriangle className="w-12 h-12 text-error mx-auto mb-2" />
                    <p className="text-error font-bold text-xl">ACTIVE</p>
                  </div>
                </div>

                <div className={`max-w-md mx-auto p-4 rounded-xl ${bgMuted}`}>
                  <p className={`font-bold mb-2 ${textPrimary}`}>🚨 Emergency alert sent!</p>
                  <ul className={`space-y-1 ${textSecondary} text-sm`}>
                    <li>✓ Emergency contact notified</li>
                    <li>✓ Location shared: Connaught Place, Delhi</li>
                    <li>✓ Accessibility needs: Wheelchair user, needs lift access</li>
                    <li>✓ Local disability helpline alerted</li>
                  </ul>
                </div>

                <div className="flex justify-center gap-4 flex-wrap">
                  <button
                    onClick={() => setSosActive(false)}
                    className="px-8 py-4 rounded-xl bg-success text-white font-bold text-lg flex items-center gap-2"
                  >
                    <Shield className="w-6 h-6" /> I'm Safe — Cancel Alert
                  </button>
                  <button className="px-8 py-4 rounded-xl bg-error text-white font-bold text-lg flex items-center gap-2">
                    <Phone className="w-6 h-6" /> Need Medical Help
                  </button>
                </div>
                <p className={`text-sm ${textSecondary}`}>Alert will auto-cancel in 10 seconds if you press "I'm Safe"</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
