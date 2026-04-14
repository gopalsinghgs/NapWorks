import {supabase} from '../config/supabase';

const BUCKET = 'gallery-images';

export async function uploadToStorage(imageUri) {
  const filename = `${Date.now()}_${imageUri.split('/').pop()}`;
  const ext = filename.split('.').pop()?.toLowerCase() || 'jpg';
  const mimeType = ext === 'png' ? 'image/png' : 'image/jpeg';

  const response = await fetch(imageUri);
  const arrayBuffer = await response.arrayBuffer();
  const fileBody = new Uint8Array(arrayBuffer);

  const {error} = await supabase.storage
    .from(BUCKET)
    .upload(filename, fileBody, {contentType: mimeType, upsert: false});

  if (error) throw new Error(error.message);

  const {data} = supabase.storage.from(BUCKET).getPublicUrl(filename);
  return data.publicUrl;
}
