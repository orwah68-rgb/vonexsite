// Link-preview image for each page.
export function shareImage(path) {
  const name = /brother/.test(path) ? 'share-brother'
    : /managed-print/.test(path) ? 'share-managed-print'
    : /lease|leasing|rental|used-copiers/.test(path) ? 'share-lease'
    : /repair|copier-service|printer-service|maintenance/.test(path) ? 'share-repair'
    : 'share-machines';
  return `https://vonex.ca/${name}.jpg`;
}
