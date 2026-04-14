import {supabase} from '../config/supabase';

export async function saveGalleryItem({referenceName, imageUrl, sourceType}) {
  const {data, error} = await supabase
    .from('gallery')
    .insert([{reference_name: referenceName, image_url: imageUrl, source_type: sourceType}])
    .select()
    .single();

  if (error) throw new Error(error.message);
  return data;
}

export async function fetchGallery() {
  const {data, error} = await supabase
    .from('gallery')
    .select('*')
    .order('created_at', {ascending: false});

  if (error) throw new Error(error.message);
  return data || [];
}

export function subscribeToGallery(onNewItem) {
  return supabase
    .channel('gallery-inserts')
    .on(
      'postgres_changes',
      {event: 'INSERT', schema: 'public', table: 'gallery'},
      payload => onNewItem(payload.new),
    )
    .subscribe();
}
