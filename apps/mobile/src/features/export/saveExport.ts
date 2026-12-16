import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';

/** Native: write the export to the cache directory and open the share sheet. */
export async function saveExport(content: string, filename: string): Promise<'shared' | 'saved'> {
  const file = new File(Paths.cache, filename);
  if (file.exists) file.delete();
  file.create();
  file.write(content);
  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri, { mimeType: 'application/json', dialogTitle: filename, UTI: 'public.json' });
    return 'shared';
  }
  return 'saved';
}
