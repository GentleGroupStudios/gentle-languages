/** Native: React Native FormData accepts { uri, name, type } file descriptors. */
export async function appendAudioFile(form: FormData, field: string, uri: string) {
  const ext = /\.(\w+)$/.exec(uri)?.[1]?.toLowerCase() ?? 'm4a';
  const type = ext === 'wav' ? 'audio/wav' : ext === 'webm' ? 'audio/webm' : ext === '3gp' ? 'audio/3gpp' : 'audio/mp4';
  form.append(field, { uri, name: `recording.${ext}`, type } as unknown as Blob);
}
