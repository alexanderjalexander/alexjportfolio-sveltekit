import { expoOut } from 'svelte/easing';

const CELL_SIZE = 50;
const DURATION_MS = 500;
const STAGGER_MS = 0.05 * DURATION_MS;
const AXIS_WIDTH = 3;
const LINE_WIDTH = 1;

/**
 * Clamps a numeric value from 0 to 1.
 * @param {number} value A number.
 * @returns {number} A number between 0 and 1.
 */
function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/**
 * Snaps a value to the nearest <x>.5.
 * @param {number} value A number.
 * @returns {number} A number rounded to the nearest 0.5 (not .0)
 */
function snap(value: number): number {
  return Math.floor(value) + 0.5;
}

/**
 * Calculates the current grid animation progression.
 * @param {number} elapsed Time elapsed since animation start.
 * @param {number} delayMs Initial delay before animation happens.
 * @returns {number} Current progress, from 0 to 1.
 */
function gridProgressAt(elapsed: number, delayMs: number = 0) {
  return expoOut(clamp01((elapsed - delayMs) / DURATION_MS));
}

/**
 * Primitive function to draw a single line on the grid context.
 * @param {CanvasRenderingContext2D} ctx Canvas to render the line onto.
 * @param {number} p1x Point 1 X coordinate
 * @param {number} p1y Point 1 Y coordinate
 * @param {number} p2x Point 2 X coordinate
 * @param {number} p2y Point 2 Y coordinate
 * @param {number} strokeWidth The stroke width each line should possess
 */
function drawLine(
  ctx: CanvasRenderingContext2D,
  p1x: number,
  p1y: number,
  p2x: number,
  p2y: number,
  strokeWidth: number = 1
): void {
  ctx.lineWidth = strokeWidth;
  ctx.beginPath();
  ctx.moveTo(snap(p1x), snap(p1y));
  ctx.lineTo(snap(p2x), snap(p2y));
  ctx.stroke();
}

/**
 * Draws a singular frame, of the the grid squares onto a chosen canvas rendering element.
 * @param {CanvasRenderingContext2D} ctx Canvas to render the grid frame onto.
 * @param {number} elapsed A non-eased float that tracks progression of the animation.
 * @param {string} lineColor A string representing the color for the lines to draw.
 * @returns {boolean} Whether the animation finished.
 */
export function drawGrid(
  ctx: CanvasRenderingContext2D,
  elapsed: number,
  lineColor: string
): boolean {
  // Basic constant variables n config things.
  const { width, height } = ctx.canvas;
  const halfWidth = width / 2;
  const halfHeight = height / 2;
  const centerX = halfWidth + 0.5;
  const centerY = halfHeight + 0.5;

  // Clear it all away
  ctx.clearRect(0, 0, width, height);
  ctx.strokeStyle = lineColor;

  /**
   * Draws a vertical (T-B) line from a specific X coordinate, growing from the center.
   * @param {number} x X coordinate to print the vertical line from.
   * @param {number} progress Progress, from 0 to 1.
   * @param {number} lineWidth Width of the line to draw it at.
   * @returns {void}
   */
  function drawVerticalLine(x: number, progress: number, lineWidth: number = 1): void {
    const y1 = centerY - progress * halfHeight;
    const y2 = centerY + progress * halfHeight;
    drawLine(ctx, x, y1, x, y2, lineWidth);
  }

  /**
   * Draws a horizontal (L-R) line from a specific Y coordinate, growing from the center.
   * @param {number} y Y coordinate to print the horizontal line from.
   * @param {number} progress Progress, from 0 to 1.
   * @param {number} lineWidth Width of the line to draw it at.
   * @returns {void}
   */
  function drawHorizontalLine(y: number, progress: number, lineWidth: number = 1): void {
    const x1 = centerX - progress * halfWidth;
    const x2 = centerX + progress * halfWidth;
    drawLine(ctx, x1, y, x2, y, lineWidth);
  }

  /**
   * Draws pairs of lines on either side of the center.
   * @param {number} halfSpan Half of the width/height.
   * @param {number} center The center coordinate (X or Y) to print from.
   * @param {function} drawFunc Function to draw a line
   * @param {number} lineWidth Width of the line to draw it at.
   * @returns {void}
   */
  function drawPairs(
    halfSpan: number,
    center: number,
    drawFunc: typeof drawVerticalLine,
    lineWidth: number = 1
  ): void {
    for (let i = 1; i * CELL_SIZE <= halfSpan; i++) {
      // Check the progress again, and update our base "done" variable
      // to ensure that we account for the paired lines we have here.
      const progress = gridProgressAt(elapsed, i * STAGGER_MS);
      done &&= progress >= 1;
      drawFunc(center - i * CELL_SIZE, progress, lineWidth);
      drawFunc(center + i * CELL_SIZE, progress, lineWidth);
    }
  }

  // Main Center Line
  const axisProgress = gridProgressAt(elapsed);
  let done = axisProgress >= 1;
  drawVerticalLine(centerX, axisProgress, AXIS_WIDTH);
  drawHorizontalLine(centerY, axisProgress, AXIS_WIDTH);

  // Paried Lines
  drawPairs(halfWidth, centerX, drawVerticalLine, LINE_WIDTH);
  drawPairs(halfHeight, centerY, drawHorizontalLine, LINE_WIDTH);

  // Return :3
  return done;
}
