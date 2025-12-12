/*
  # Create bookings table for salon appointments

  1. New Tables
    - `bookings`
      - `id` (uuid, primary key) - Unique identifier for each booking
      - `name` (text) - Client's full name
      - `email` (text) - Client's email address
      - `phone` (text) - Client's phone number
      - `service` (text) - Selected service type
      - `date` (date) - Appointment date
      - `time` (text) - Appointment time slot
      - `message` (text, optional) - Additional notes or requests
      - `created_at` (timestamptz) - When the booking was created
      
  2. Security
    - Enable RLS on `bookings` table
    - Add policy for anyone to create bookings (public booking form)
    - Add policy for authenticated users to view all bookings (admin access)
*/

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  message text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create bookings"
  ON bookings
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all bookings"
  ON bookings
  FOR SELECT
  TO authenticated
  USING (true);