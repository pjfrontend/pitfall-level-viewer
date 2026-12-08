export const getPNGimage = (b64: string) => {
  const img = new Image();
  img.src = `data:image/png;base64,${b64}`;
  return img;
};

/** Resolves once the image has decoded, so we never draw a blank frame. */
export const whenLoaded = (img: HTMLImageElement): Promise<void> =>
  img.complete && img.naturalWidth > 0
    ? Promise.resolve()
    : new Promise(resolve => {
        img.addEventListener('load', () => resolve(), {once: true});
      });
