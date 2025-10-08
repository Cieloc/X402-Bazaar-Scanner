/*
  # Create X402 Services Table

  1. New Tables
    - `x402_services`
      - `id` (uuid, primary key)
      - `resource_url` (text, unique) - The API endpoint URL
      - `name` (text) - Service name/title
      - `description` (text) - Service description
      - `category` (text) - Service category for organization
      - `accepted_assets` (jsonb) - Payment token addresses
      - `max_payment_amount` (text) - Maximum payment amount
      - `payment_timeout` (integer) - Payment timeout in seconds
      - `network` (text) - Blockchain network (e.g., Base)
      - `supported_methods` (text[]) - HTTP methods supported
      - `input_schema` (jsonb) - Input parameters schema
      - `output_schema` (jsonb) - Output response schema
      - `metadata` (jsonb) - Additional service metadata
      - `last_synced_at` (timestamptz) - Last time data was fetched from API
      - `created_at` (timestamptz) - Record creation timestamp
      - `updated_at` (timestamptz) - Record update timestamp

  2. Security
    - Enable RLS on `x402_services` table
    - Add policy for public read access (services are publicly discoverable)
    - Services are read-only for clients (updated via backend sync)

  3. Indexes
    - Index on category for filtering
    - Index on network for filtering
    - Index on resource_url for lookups
*/

CREATE TABLE IF NOT EXISTS x402_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  resource_url text UNIQUE NOT NULL,
  name text DEFAULT '',
  description text DEFAULT '',
  category text DEFAULT 'general',
  accepted_assets jsonb DEFAULT '[]'::jsonb,
  max_payment_amount text DEFAULT '',
  payment_timeout integer DEFAULT 0,
  network text DEFAULT 'base',
  supported_methods text[] DEFAULT ARRAY[]::text[],
  input_schema jsonb DEFAULT '{}'::jsonb,
  output_schema jsonb DEFAULT '{}'::jsonb,
  metadata jsonb DEFAULT '{}'::jsonb,
  last_synced_at timestamptz DEFAULT now(),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE x402_services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view X402 services"
  ON x402_services
  FOR SELECT
  USING (true);

CREATE INDEX IF NOT EXISTS idx_x402_services_category ON x402_services(category);
CREATE INDEX IF NOT EXISTS idx_x402_services_network ON x402_services(network);
CREATE INDEX IF NOT EXISTS idx_x402_services_resource_url ON x402_services(resource_url);
