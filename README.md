# NapWorks — Digital Curator

React Native CLI app: image upload, preview, and realtime gallery — powered entirely by Supabase.

## One-time Supabase Setup (2 steps)

### Step 1 — SQL Editor → run this:
```sql
create table gallery (
  id uuid default gen_random_uuid() primary key,
  reference_name text not null,
  image_url text not null,
  source_type text,
  created_at timestamptz default now()
);
alter table gallery enable row level security;
create policy "Allow all" on gallery for all using (true) with check (true);
alter publication supabase_realtime add table gallery;
```

### Step 2 — Storage → New Bucket
- Name: `gallery-images`
- Set **Public**

## Run

```bash
npm install

# Android
npx react-native run-android

# iOS
cd ios && pod install && cd ..
npx react-native run-ios
```

## Project Structure

```
src/
  config/
    supabase.js           — Supabase client (credentials pre-filled)
  services/
    storageService.js     — Upload image to Supabase Storage → returns public URL
    databaseService.js    — Insert record, fetch gallery, realtime subscription
  screens/
    UploadScreen.js       — Select Files / Open Camera
    FinalizeScreen.js     — Preview + reference name + submit
    GalleryScreen.js      — Realtime 2-col grid + search
  navigation/
    AppNavigator.js       — Bottom tabs + stack navigator
```

## How it works

1. User picks image from gallery or camera
2. FinalizeScreen: user enters reference name → taps "Submit to Gallery"
3. `storageService` uploads image blob to Supabase Storage `gallery-images` bucket → gets public URL
4. `databaseService` inserts `{reference_name, image_url, source_type, created_at}` into `gallery` table
5. GalleryScreen realtime listener receives the INSERT event → prepends only the new item (no full reload)
6. Search filters the in-memory list as user types
