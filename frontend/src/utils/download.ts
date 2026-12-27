// Guarda un archivo que llegó como Blob, con el nombre del Content-Disposition del backend.
export const saveBlob = (blob: Blob, contentDisposition: string | undefined, fallbackName: string) => {
  const fileName = /filename="([^"]+)"/.exec(contentDisposition ?? '')?.[1] ?? fallbackName;
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();

  URL.revokeObjectURL(url);
};
