import { ExternalLink, Clock, Network, CreditCard } from 'lucide-react';
import { X402Service } from '../lib/supabase';

interface ServiceCardProps {
  service: X402Service;
  onViewDetails: (service: X402Service) => void;
}

export function ServiceCard({ service, onViewDetails }: ServiceCardProps) {
  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      nft: 'bg-blue-100 text-blue-800',
      tokens: 'bg-green-100 text-green-800',
      wallet: 'bg-orange-100 text-orange-800',
      data: 'bg-slate-100 text-slate-800',
      defi: 'bg-emerald-100 text-emerald-800',
      general: 'bg-gray-100 text-gray-800',
    };
    return colors[category] || colors.general;
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-900 mb-1">{service.name}</h3>
          <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(service.category)}`}>
            {service.category}
          </span>
        </div>
      </div>

      <p className="text-gray-600 text-sm mb-4 line-clamp-2">
        {service.description || 'No description available'}
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex items-center text-sm text-gray-500">
          <Network className="w-4 h-4 mr-2" />
          <span className="capitalize">{service.network}</span>
        </div>

        {service.max_payment_amount && (
          <div className="flex items-center text-sm text-gray-500">
            <CreditCard className="w-4 h-4 mr-2" />
            <span>Max: {service.max_payment_amount}</span>
          </div>
        )}

        {service.payment_timeout > 0 && (
          <div className="flex items-center text-sm text-gray-500">
            <Clock className="w-4 h-4 mr-2" />
            <span>{service.payment_timeout}s timeout</span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={() => onViewDetails(service)}
          className="flex-1 bg-gray-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition-colors"
        >
          View Details
        </button>
        <a
          href={service.resource_url}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          title="Open service URL"
        >
          <ExternalLink className="w-5 h-5 text-gray-600" />
        </a>
      </div>
    </div>
  );
}
