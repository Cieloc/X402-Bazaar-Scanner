import "jsr:@supabase/functions-js/edge-runtime.d.ts";
  {
    id: 'bug-bounty-intelligence',
    name: 'Bug Bounty Intelligence',
    description: 'Smart contract security analysis trained on 27,681 real accepted findings from Sherlock and Code4rena',
    endpoint: 'https://wazir-x402.duckdns.org/api/bug-intel',
    network: 'eip155:8453',
    token: '0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913',
    tokenSymbol: 'USDC',
    price: '5000000',
    priceDecimals: 6,
    category: 'AI Security / Developer Tools',
    wallet: '0xdffcC75a674257be6FE1b5549FE52e8f8a6A3A5A',
    freeTierEndpoint: 'https://wazir-x402.duckdns.org/api/vulnerability-patterns',
    mcpServer: 'https://github.com/holistis/bug-bounty-intelligence-mcp',
    x402Verified: true,
  },

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const X402_API_URL = 'https://api.cdp.coinbase.com/platform/v2/x402/discovery/resources';

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    console.log('Fetching X402 services from:', X402_API_URL);
    
    const response = await fetch(X402_API_URL, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
        'User-Agent': 'X402-Service-Bazaar/1.0',
      },
    });

    console.log('Response status:', response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error('API error:', errorText);
      return new Response(
        JSON.stringify({
          error: `API returned ${response.status}: ${response.statusText}`,
          details: errorText
        }),
        {
          status: response.status,
          headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
          },
        }
      );
    }

    const data = await response.json();
    console.log('Successfully fetched services');

    return new Response(
      JSON.stringify(data),
      {
        status: 200,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  } catch (error) {
    console.error('Error fetching X402 services:', error);
    return new Response(
      JSON.stringify({
        error: 'Failed to fetch X402 services',
        message: error instanceof Error ? error.message : 'Unknown error'
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
        },
      }
    );
  }
});