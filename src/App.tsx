import { useState, useEffect } from 'react';
import { Search, RefreshCw, Filter, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import { ServiceCard } from './components/ServiceCard';
import { ServiceDetailsModal } from './components/ServiceDetailsModal';
import { fetchAndSyncX402Services, getX402Services } from './services/x402Service';
import { X402Service } from './lib/supabase';

function App() {
  const [services, setServices] = useState<X402Service[]>([]);
  const [filteredServices, setFilteredServices] = useState<X402Service[]>([]);
  const [selectedService, setSelectedService] = useState<X402Service | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedNetwork, setSelectedNetwork] = useState('all');
  const [syncStatus, setSyncStatus] = useState<{
    show: boolean;
    type: 'success' | 'error' | 'info';
    message: string;
  } | null>(null);

  const categories = ['all', 'nft', 'tokens', 'wallet', 'data', 'defi', 'general'];
  const networks = ['all', 'base', 'ethereum', 'polygon'];

  useEffect(() => {
    loadServices();
  }, []);

  async function loadServices() {
    try {
      setIsLoading(true);
      const data = await getX402Services();
      setServices(data || []);
    } catch (error) {
      console.error('Error loading services:', error);
    } finally {
      setIsLoading(false);
    }
  }

  async function handleSync() {
    try {
      setIsSyncing(true);
      setSyncStatus(null);
      const result = await fetchAndSyncX402Services();

      if (result.success) {
        if (result.servicesFound === 0) {
          setSyncStatus({
            show: true,
            type: 'info',
            message: 'API responded successfully, but no services were found in the response.'
          });
        } else {
          setSyncStatus({
            show: true,
            type: 'success',
            message: `Successfully synced ${result.servicesSynced} of ${result.servicesFound} services from the API.`
          });
        }
      } else {
        setSyncStatus({
          show: true,
          type: 'error',
          message: result.error || 'Failed to sync services. Check console for details.'
        });
      }

      await loadServices();
    } catch (error) {
      console.error('Error syncing services:', error);
      setSyncStatus({
        show: true,
        type: 'error',
        message: 'An unexpected error occurred while syncing.'
      });
    } finally {
      setIsSyncing(false);
    }
  }

  useEffect(() => {
    let filtered = [...services];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (service) =>
          service.name.toLowerCase().includes(query) ||
          service.description.toLowerCase().includes(query) ||
          service.resource_url.toLowerCase().includes(query)
      );
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((service) => service.category === selectedCategory);
    }

    if (selectedNetwork !== 'all') {
      filtered = filtered.filter((service) => service.network === selectedNetwork);
    }

    setFilteredServices(filtered);
  }, [services, searchQuery, selectedCategory, selectedNetwork]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">X402 Service Bazaar</h1>
              <p className="text-gray-600">
                Discover and explore payable API endpoints on the Coinbase network
              </p>
            </div>
            <button
              onClick={handleSync}
              disabled={isSyncing}
              className="flex items-center gap-2 bg-gray-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-gray-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-5 h-5 ${isSyncing ? 'animate-spin' : ''}`} />
              {isSyncing ? 'Syncing...' : 'Sync Services'}
            </button>
          </div>
        </header>

        {syncStatus?.show && (
          <div className={`mb-6 p-4 rounded-lg flex items-start gap-3 ${
            syncStatus.type === 'success' ? 'bg-green-50 border border-green-200' :
            syncStatus.type === 'error' ? 'bg-red-50 border border-red-200' :
            'bg-blue-50 border border-blue-200'
          }`}>
            {syncStatus.type === 'success' && <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />}
            {syncStatus.type === 'error' && <XCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />}
            {syncStatus.type === 'info' && <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />}
            <div className="flex-1">
              <p className={`text-sm ${
                syncStatus.type === 'success' ? 'text-green-800' :
                syncStatus.type === 'error' ? 'text-red-800' :
                'text-blue-800'
              }`}>{syncStatus.message}</p>
            </div>
            <button
              onClick={() => setSyncStatus(null)}
              className="text-gray-400 hover:text-gray-600"
            >
              ×
            </button>
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Filters</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search services..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all"
              />
            </div>

            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all capitalize"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === 'all' ? 'All Categories' : category}
                </option>
              ))}
            </select>

            <select
              value={selectedNetwork}
              onChange={(e) => setSelectedNetwork(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent outline-none transition-all capitalize"
            >
              {networks.map((network) => (
                <option key={network} value={network}>
                  {network === 'all' ? 'All Networks' : network}
                </option>
              ))}
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="flex items-center justify-center py-20">
            <RefreshCw className="w-8 h-8 text-gray-400 animate-spin" />
          </div>
        ) : filteredServices.length === 0 ? (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <p className="text-gray-600 text-lg mb-4">
              {services.length === 0
                ? 'No services found. Click "Sync Services" to fetch the latest services.'
                : 'No services match your filters.'}
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 text-gray-600">
              Showing {filteredServices.length} of {services.length} services
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onViewDetails={setSelectedService}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <ServiceDetailsModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}

export default App;
