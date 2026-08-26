import { supabase } from '../lib/supabase';
  {
    id: 'bug-bounty-intelligence',
    name: 'Bug Bounty Intelligence',
    description: 'Smart contract security analysis trained on 27,681 real accepted findings from Sherlock and Code4rena',
    endpoint: 'https://wazir-x402.duckdns.org/api/bug-intel',
    network: 'eip155:8453',
    networkName: 'Base mainnet',
    tokenAddress: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    tokenSymbol: 'USDC',
    priceAmount: '5000000',
    priceFormatted: '5',
    priceDecimals: 6,
    category: 'AI Security / Developer Tools',
    payToAddress: '0xdffcC75a674257be6FE1b5549FE52e8f8a6A3A5A',
    freeTierEndpoint: 'https://wazir-x402.duckdns.org/api/vulnerability-patterns',
    freeTierDescription: 'Returns historical vulnerability acceptance rates without payment',
    x402Compliance: {
      discovery: 'GET /api/bug-intel returns HTTP 402 with X-Payment-Info header',
      payment: 'POST with valid x402 payment header triggers the security scan',
    },
    tags: ['security', 'smart-contracts', 'audit', 'ai'],
  },

const EDGE_FUNCTION_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/fetch-x402-services`;

export interface SyncResult {
  success: boolean;
  servicesFound: number;
  servicesSynced: number;
  apiResponse?: any;
  error?: string;
}

export async function fetchAndSyncX402Services(): Promise<SyncResult> {
  try {
    console.log('Fetching from Edge Function:', EDGE_FUNCTION_URL);
    const response = await fetch(EDGE_FUNCTION_URL, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
    });
    console.log('Response status:', response.status, response.statusText);

    if (!response.ok) {
      return {
        success: false,
        servicesFound: 0,
        servicesSynced: 0,
        error: `API returned ${response.status}: ${response.statusText}`
      };
    }

    const data = await response.json();
    console.log('API Response:', data);

    let services = [];
    if (data.items && Array.isArray(data.items)) {
      services = data.items;
    } else if (Array.isArray(data)) {
      services = data;
    } else if (data.resources && Array.isArray(data.resources)) {
      services = data.resources;
    } else if (data.services && Array.isArray(data.services)) {
      services = data.services;
    } else if (data.data && Array.isArray(data.data)) {
      services = data.data;
    }

    console.log('Services found:', services.length);

    let syncedCount = 0;
    for (const service of services) {
      const accepts = service.accepts?.[0] || {};
      const resourceUrl = service.resource || service.url || service.resource_url || '';
      const inputSchema = accepts.outputSchema?.input || service.input_schema || service.schema?.input || {};
      const outputSchema = accepts.outputSchema?.output || service.output_schema || service.schema?.output || {};

      const method = inputSchema.method || 'GET';
      const supportedMethods = Array.isArray(method) ? method : [method];

      const serviceData = {
        resource_url: resourceUrl,
        name: service.name || service.title || extractNameFromUrl(resourceUrl),
        description: accepts.description || service.description || '',
        category: service.category || categorizeService(service),
        accepted_assets: accepts.asset ? [accepts.asset] : (service.accepted_assets || service.payment?.accepted_assets || []),
        max_payment_amount: accepts.maxAmountRequired || service.max_payment_amount || service.payment?.max_amount || '',
        payment_timeout: accepts.maxTimeoutSeconds || service.payment_timeout || service.payment?.timeout || 0,
        network: accepts.network || service.network || 'base',
        supported_methods: supportedMethods,
        input_schema: inputSchema,
        output_schema: outputSchema,
        metadata: service.metadata || {},
        last_synced_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      };

      const { error } = await supabase
        .from('x402_services')
        .upsert(serviceData, {
          onConflict: 'resource_url',
          ignoreDuplicates: false
        });

      if (error) {
        console.error('Error syncing service:', resourceUrl, error);
        console.error('Service data:', serviceData);
      } else {
        syncedCount++;
      }
    }

    return {
      success: true,
      servicesFound: services.length,
      servicesSynced: syncedCount,
      apiResponse: data
    };
  } catch (error) {
    console.error('Error fetching X402 services:', error);
    return {
      success: false,
      servicesFound: 0,
      servicesSynced: 0,
      error: error instanceof Error ? error.message : 'Unknown error'
    };
  }
}

function extractNameFromUrl(url: string): string {
  if (!url) return 'Unnamed Service';
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split('/').filter(p => p);
    return pathParts[pathParts.length - 1] || urlObj.hostname;
  } catch {
    return 'Unnamed Service';
  }
}

function categorizeService(service: any): string {
  const url = service.url || service.resource_url || '';
  const description = (service.description || '').toLowerCase();

  if (url.includes('nft') || description.includes('nft')) return 'nft';
  if (url.includes('token') || description.includes('token')) return 'tokens';
  if (url.includes('wallet') || description.includes('wallet')) return 'wallet';
  if (url.includes('data') || description.includes('data')) return 'data';
  if (url.includes('defi') || description.includes('defi')) return 'defi';

  return 'general';
}

export async function getX402Services(filters?: {
  category?: string;
  network?: string;
  search?: string;
}) {
  let query = supabase
    .from('x402_services')
    .select('*')
    .order('name');

  if (filters?.category && filters.category !== 'all') {
    query = query.eq('category', filters.category);
  }

  if (filters?.network && filters.network !== 'all') {
    query = query.eq('network', filters.network);
  }

  if (filters?.search) {
    query = query.or(`name.ilike.%${filters.search}%,description.ilike.%${filters.search}%`);
  }

  const { data, error } = await query;

  if (error) {
    console.error('Error fetching services:', error);
    throw error;
  }

  return data;
}
