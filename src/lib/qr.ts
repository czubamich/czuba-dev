/** One SVG path for all dark modules; runs in a row are merged so no hairlines show between them. */
export function qrPath(modules: boolean[][]): string {
  let path = '';
  modules.forEach((row, y) => {
    let start = 0;
    while (start < row.length) {
      if (!row[start]) {
        start += 1;
        continue;
      }
      let end = start;
      while (row[end]) end += 1;
      path += `M${start} ${y}h${end - start}v1h-${end - start}z`;
      start = end;
    }
  });
  return path;
}
