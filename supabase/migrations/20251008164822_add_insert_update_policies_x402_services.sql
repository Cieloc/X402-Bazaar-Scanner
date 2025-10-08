/*
  # Add INSERT and UPDATE policies for x402_services table

  1. Security Changes
    - Add policy to allow anyone to insert new X402 services
    - Add policy to allow anyone to update existing X402 services
    
  2. Notes
    - These policies are permissive to allow the sync operation to work
    - The services are public data from the X402 API
    - Consider restricting to service role or specific authenticated users in production
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'x402_services' 
    AND policyname = 'Anyone can insert X402 services'
  ) THEN
    CREATE POLICY "Anyone can insert X402 services"
      ON x402_services
      FOR INSERT
      TO public
      WITH CHECK (true);
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_policies 
    WHERE tablename = 'x402_services' 
    AND policyname = 'Anyone can update X402 services'
  ) THEN
    CREATE POLICY "Anyone can update X402 services"
      ON x402_services
      FOR UPDATE
      TO public
      USING (true)
      WITH CHECK (true);
  END IF;
END $$;