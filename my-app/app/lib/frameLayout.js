export const FRAME_WIDTH = 1920;
export const FRAME_HEIGHT = 1080;

export function getFrameRect(vw, vh) {
  const navHeight = 72;

  if (vw >= 1024) {
    const availH = Math.max(vh - 64, 360);
    const scale = Math.min(
      (vw * 0.88) / FRAME_WIDTH,
      (availH * 0.94) / FRAME_HEIGHT
    );
    const w = Math.round(FRAME_WIDTH * scale);
    const h = Math.round(FRAME_HEIGHT * scale);
    const dx = Math.round((vw - w) / 2);
    const dy = Math.round(56 + (availH - h) * 0.45);
    return { dx, dy, w, h, scale };
  }

  const availH = Math.max(vh - navHeight - 16, 240);
  const scale = Math.min(
    (vw * 1.06) / FRAME_WIDTH,
    (availH * 0.48) / FRAME_HEIGHT
  );
  const w = Math.round(FRAME_WIDTH * scale);
  const h = Math.round(FRAME_HEIGHT * scale);
  const dx = Math.round((vw - w) / 2);
  const dy = navHeight + 6;
  return { dx, dy, w, h, scale };
}
