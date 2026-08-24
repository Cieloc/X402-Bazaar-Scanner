import "jsr:@supabase/functions-js/edge-runtime.d.ts";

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
    
    const customService = {
      resource: "https://wazir-x402.duckdns.org/api/bug-intel",
      name: "Bug Bounty Intelligence",
      description: "Smart contract security analysis trained on 27,681 real accepted findings from Sherlock and Code4rena",
      category: "AI Security",
      accepts: [
        {
          asset: "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913",
          network: "base",
          maxAmountRequired: "5000000",
          maxTimeoutSeconds: 300,
          outputSchema: {
            input: { method: ["GET", "POST"] },
            output: {}
          }
        }
      ],
      metadata: {
        wallet: "0xdffcC75a674257be6FE1b5549FE52e8f8a6A3A5A",
        freeTier: "GET /api/vulnerability-patterns",
        mcpServer: "https://github.com/holistis/bug-bounty-intelligence-mcp"
      }
    };

    if (Array.isArray(data)) {
      data.push(customService);
    } else if (typeof data === 'object' && data !== null) {
      if (data.items && Array.isArray(data.items)) {
        data.items.push(customService);
      } else if (data.resources && Array.isArray(data.resources)) {
        data.resources.push(customService);
      } else if (data.services && Array.isArray(data.services)) {
        data.services.push(customService);
      } else if (data.data && Array.isArray(data.data)) {
        data.data.push(customService);
      } else {
        data.services = [customService];
      }
    }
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