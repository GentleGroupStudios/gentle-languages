/** Web: recordings are blob: URLs — fetch the Blob and append it. */
export async function appendAudioFile(form: FormData, field: string, uri: string) {
  const blob = await (await fetch(uri)).blob();
  const ext = blob.type.includes('ogg') ? 'ogg' : blob.type.includes('mp4') ? 'm4a' : 'webm';
  form.append(field, blob, `recording.${ext}`);
}
