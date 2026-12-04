/*
# RescuePlate: contact messages + donations

1. Purpose
   RescuePlate connects businesses with surplus food to community organizations.
   This migration creates the two tables the app needs:
   - `contact_messages`: messages sent from the public contact form.
   - `donations`: food donation listings created by signed-in users on their dashboard.

2. New Tables
   - `contact_messages`
     - `id` (uuid, primary key)
     - `name` (text, not null) — sender's name
     - `email` (text, not null) — sender's email
     - `subject` (text, not null) — message subject
     - `message` (text, not null) — message body
     - `created_at` (timestamptz, defaults to now)
   - `donations`
     - `id` (uuid, primary key)
     - `user_id` (uuid, not null, defaults to the authenticated user) — owner
     - `title` (text, not null) — what food is being donated
     - `category` (text, not null) — produce / bakery / prepared meals / packaged / dairy
     - `quantity` (text, not null) — human-readable quantity, e.g. "20 meals"
     - `location` (text, not null) — pickup location
     - `status` (text, not null, defaults to 'available') — available / claimed / delivered
     - `created_at` (timestamptz, defaults to now)

3. Modified Tables
   - None.

4. Security
   - RLS enabled on both tables.
   - `contact_messages`: anon + authenticated may INSERT (the public contact form);
     no read access, so collected messages stay private.
   - `donations`: authenticated only, fully owner-scoped via auth.uid() —
     each user sees and manages only their own donations.
   - Grants limited to the roles and verbs the app actually uses.

5. Important Notes
   - `donations.user_id` defaults to `auth.uid()` so frontend inserts can omit it.
   - No destructive operations; safe to re-run.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS donations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL DEFAULT auth.uid() REFERENCES auth.users(id) ON DELETE CASCADE,
  title text NOT NULL,
  category text NOT NULL,
  quantity text NOT NULL,
  location text NOT NULL,
  status text NOT NULL DEFAULT 'available',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE donations ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can submit a contact message" ON contact_messages;
CREATE POLICY "Anyone can submit a contact message"
ON contact_messages FOR INSERT
TO anon, authenticated
WITH CHECK (true);

GRANT INSERT (name, email, subject, message) ON contact_messages TO anon, authenticated;

DROP POLICY IF EXISTS "Users can view own donations" ON donations;
CREATE POLICY "Users can view own donations"
ON donations FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can create own donations" ON donations;
CREATE POLICY "Users can create own donations"
ON donations FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update own donations" ON donations;
CREATE POLICY "Users can update own donations"
ON donations FOR UPDATE
TO authenticated
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete own donations" ON donations;
CREATE POLICY "Users can delete own donations"
ON donations FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

GRANT SELECT, INSERT, UPDATE, DELETE ON donations TO authenticated;
