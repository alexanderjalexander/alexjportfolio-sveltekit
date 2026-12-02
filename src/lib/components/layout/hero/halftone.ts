const SPACING = 24;
const BASE_RADIUS = 4;
const FADE_FRACTION = 1 / 3;

/**
 * Draws a single dot on a canvas.
 * @param {CanvasRenderingContext2D} ctx Canvas to render the dot on
 * @param {number} x The x coordinate to print the center of the dot at.
 * @param {number} y The y coordinate to print the center of the dot at.
 * @param {number} radius The size of the dot to draw.
 * @param {string} color The color of the dot.
 * @param {number} opacity The opacity of the dot.
 */
function drawDot(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number, color: string, opacity: number = 1): void {
  radius = Math.max(0, radius);

  // Opacity to Hex String conversion, merging in with color.
  opacity = Math.floor(Math.max(0, Math.min(1, opacity)) * 255);
  let opacityHex = opacity.toString(16);
  let colorWithAlpha = `#${color.trim().replaceAll("#", "")}${opacityHex}`.toLowerCase();

  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fillStyle = colorWithAlpha;
  ctx.fill();
}

/**
 * Draws a halftone effect onto a specific canvas rendering context.
 * @param {CanvasRenderingContext2D} ctx Canvas to render the halftone effect on.
 * @param {number} elapsed Time elapsed since animation start.
 * @param {string} color the color to draw the halftone with.
 */
export function drawHalftone(ctx: CanvasRenderingContext2D, elapsed: number, color: string): void {
  // Configuration stuff.
  const { width, height } = ctx.canvas;
  const fadeDistance = height * FADE_FRACTION;

  // Clear it away.
  ctx.clearRect(0, 0, width, height);

  // Size Rule:
  // - at bottom or top, size multiplier is 1
  // - at 1/3 of the way towards the middle, size multiplier is 0

  // Halftone Pattern Rule:
  // - Radius determines the 4 corners directions away from the center point.
  // - Use cosine and sine in Desmos to determine the points positions.
  //   - https://www.desmos.com/calculator/1nac23r72x

  // Looping Rules:
  // - Cannot do columns and rows, so no width and height...
  // -

  // TODO: Implement

}
