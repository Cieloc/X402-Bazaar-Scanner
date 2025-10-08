import { X, ExternalLink, Code } from 'lucide-react';
import { X402Service } from '../lib/supabase';

interface ServiceDetailsModalProps {
  service: X402Service | null;
  onClose: () => void;
}

export function ServiceDetailsModal({ service, onClose }: ServiceDetailsModalProps) {
  if (!service) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{service.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Description</h3>
            <p className="text-gray-700">{service.description || 'No description available'}</p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Resource URL</h3>
            <a
              href={service.resource_url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 break-all"
            >
              {service.resource_url}
              <ExternalLink className="w-4 h-4 flex-shrink-0" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Network</h3>
              <p className="text-gray-900 capitalize">{service.network}</p>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Category</h3>
              <p className="text-gray-900 capitalize">{service.category}</p>
            </div>

            {service.max_payment_amount && (
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Max Payment</h3>
                <p className="text-gray-900">{service.max_payment_amount}</p>
              </div>
            )}

            {service.payment_timeout > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Payment Timeout</h3>
                <p className="text-gray-900">{service.payment_timeout} seconds</p>
              </div>
            )}
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Supported Methods</h3>
            <div className="flex flex-wrap gap-2">
              {service.supported_methods.map((method) => (
                <span
                  key={method}
                  className="px-3 py-1 bg-gray-100 text-gray-800 rounded-md text-sm font-medium"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {service.accepted_assets && service.accepted_assets.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2">Accepted Assets</h3>
              <div className="space-y-2">
                {service.accepted_assets.map((asset: any, index: number) => (
                  <div key={index} className="p-3 bg-gray-50 rounded-lg text-sm font-mono text-gray-700 break-all">
                    {typeof asset === 'string' ? asset : JSON.stringify(asset)}
                  </div>
                ))}
              </div>
            </div>
          )}

          {service.input_schema && Object.keys(service.input_schema).length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" />
                Input Schema
              </h3>
              <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg text-xs overflow-x-auto">
                {JSON.stringify(service.input_schema, null, 2)}
              </pre>
            </div>
          )}

          {service.output_schema && Object.keys(service.output_schema).length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-gray-500 uppercase mb-2 flex items-center gap-2">
                <Code className="w-4 h-4" />
                Output Schema
              </h3>
              <pre className="p-4 bg-gray-900 text-gray-100 rounded-lg text-xs overflow-x-auto">
                {JSON.stringify(service.output_schema, null, 2)}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
