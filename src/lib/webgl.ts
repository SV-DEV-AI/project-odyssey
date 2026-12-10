export type WebGLSupportStatus = "supported" | "unsupported" | "ssr";

export interface WebGLCapabilities {
  status: WebGLSupportStatus;
  webgl2Global: boolean;
  reason?: string;
}

/**
 * Lightweight, zero-context-creation check for WebGL2 API support.
 * Avoids creating and discarding a temporary WebGL2 context before R3F mounts.
 * Actual WebGL2 context creation and renderer initialization are handled once
 * by Three.js / React Three Fiber inside <ErrorBoundary>.
 */
export function checkWebGL2Support(): WebGLCapabilities {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return {
      status: "ssr",
      webgl2Global: false,
      reason: "SSR environment",
    };
  }

  const webgl2Global = typeof window.WebGL2RenderingContext !== "undefined";
  const hasCanvas = typeof HTMLCanvasElement !== "undefined";

  if (!webgl2Global || !hasCanvas) {
    return {
      status: "unsupported",
      webgl2Global,
      reason: "WebGL2RenderingContext is not supported by this browser.",
    };
  }

  return {
    status: "supported",
    webgl2Global: true,
  };
}
