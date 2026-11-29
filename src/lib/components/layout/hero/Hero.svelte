<!-- TODO: IMPLEMENT -->
<script lang="ts">
  import { drawGrid } from './grid';
  import { drawHalftone } from './halftone';

  // Main Control Elements
  let heroContainer: HTMLDivElement;
  let gridCanvas: HTMLCanvasElement;
  let dotsCanvas: HTMLCanvasElement;

  // Main UseEffect for all canvas elements
  $effect(() => {
    if (!gridCanvas || !dotsCanvas) return;

    // Canvas's and Contexts
    const gridCtx: CanvasRenderingContext2D = gridCanvas.getContext('2d')!;
    const dotsCtx: CanvasRenderingContext2D = dotsCanvas.getContext('2d')!;
    const cvss: HTMLCanvasElement[] = [gridCanvas, dotsCanvas];

    // Timing & Animation Control
    let frameId = 0;
    let startTime: number | null = null;
    let elapsed: number = 0;
    let gridDone = false;
    let drawColor = '';

    /**
     * Reads the secondary color from the CSS stylesheet into `lineColor`.
     */
    function readLineColor() {
      drawColor = getComputedStyle(document.documentElement)
        .getPropertyValue('--color-secondary')
        .trim();
    }

    /**
     * Renders an animation frame of the gridlines based on the elapsed time given.
     * @returns {void}
     */
    function renderGrid(): void {
      gridDone = drawGrid(gridCtx, elapsed, drawColor);
    }

    /**
     * Renders an animation frame of the gridlines based on the elapsed time given.
     * @returns {void}
     */
    function renderHalftone(): void {
      drawHalftone(dotsCtx, elapsed, drawColor);
    }

    /**
     * Updates the dimensions of all HTML canvas elements.
     */
    function updateCanvasDimensions(): void {
      const width = heroContainer.offsetWidth;
      const height = heroContainer.offsetHeight;

      for (const canvas of cvss) {
        canvas.width = width;
        canvas.height = height;
        canvas.style.width = width + 'px';
        canvas.style.height = height + 'px';
      }

      readLineColor();
      renderGrid();
    }

    /**
     * Looping function for the animations given.
     * @param {number} timestamp Animation frame timestamp
     * @returns {void}
     */
    function loop(timestamp: number): void {
      if (startTime === null) startTime = timestamp;
      elapsed = timestamp - startTime;

      if (!gridDone) {
        renderGrid();
      }

      renderHalftone();
      frameId = requestAnimationFrame(loop);
    }

    // Necessary animation loop observer
    const resizeObserver = new ResizeObserver(updateCanvasDimensions);
    resizeObserver.observe(heroContainer);
    frameId = requestAnimationFrame(loop);

    return () => {
      resizeObserver.disconnect();
      cancelAnimationFrame(frameId);
    };
  });
</script>

<div bind:this={heroContainer} class="hero_container">
  <canvas bind:this={gridCanvas}></canvas>
  <canvas bind:this={dotsCanvas}></canvas>
</div>

<style>
  .hero_container {
    position: relative;
    width: 100lvw;
    height: 100lvh;
    overflow: hidden;

    canvas {
      position: absolute;
    }
  }
</style>
