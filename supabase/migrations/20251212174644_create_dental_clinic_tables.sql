/*
  # Create dental clinic appointment and contact tables

  1. New Tables
    - `appointments`
      - `id` (uuid, primary key)
      - `name` (text) - Patient name
      - `email` (text) - Patient email
      - `phone` (text) - Patient phone number
      - `service` (text) - Dental service type
      - `date` (date) - Appointment date
      - `time` (text) - Appointment time
      - `notes` (text, optional) - Additional notes
      - `created_at` (timestamptz) - Booking timestamp
      
    - `contact_messages`
      - `id` (uuid, primary key)
      - `name` (text) - Sender name
      - `email` (text) - Sender email
      - `phone` (text) - Sender phone
      - `subject` (text) - Message subject
      - `message` (text) - Message body
      - `created_at` (timestamptz) - Submission timestamp
      
  2. Security
    - Enable RLS on both tables
    - Allow public inserts for appointments and messages
    - Restrict viewing to authenticated users only
*/

CREATE TABLE IF NOT EXISTS appointments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  service text NOT NULL,
  date date NOT NULL,
  time text NOT NULL,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can create appointments"
  ON appointments
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all appointments"
  ON appointments
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can submit contact messages"
  ON contact_messages
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view all messages"
  ON contact_messages
  FOR SELECT
  TO authenticated
  USING (true);
