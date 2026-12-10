export type WebGLContextResult =
  | "webgl2-high-perf"
  | "webgl2-default"
  | "webgl1-only"
  | "none"
  | "ssr";

export interface WebGLCapabilities {
  supported: boolean | null;
  webgl2Global: boolean;
  contextResult: WebGLContextResult;
  powerPreference: WebGLPowerPreference;
  renderer: string | null;
  reason?: string;
}

function readRenderer(gl: WebGLRenderingContext | WebGL2RenderingContext): string | null {
  try {
    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    if (debugInfo) {
      const value = gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL);
      if (typeof value === "string" && value.length > 0) {
        return value;
      }
    }
    return "WebGL2 Enabled";
  } catch {
    return "WebGL2 Enabled";
  }
}

function releaseProbeContext(gl: WebGLRenderingContext | WebGL2RenderingContext) {
  try {
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    // Ignore cleanup errors on probe canvas
  }
}

/**
 * Safely probes WebGL2 availability on the client.
 * Tries high-performance first, then falls back to default powerPreference
 * in case the browser/driver rejects explicit high-performance hints.
 */
export function detectWebGL2(): WebGLCapabilities {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return {
      supported: null,
      webgl2Global: false,
      contextResult: "ssr",
      powerPreference: "default",
      renderer: null,
      reason: "SSR environment",
    };
  }

  const webgl2Global = typeof window.WebGL2RenderingContext !== "undefined";

  try {
    const canvas = document.createElement("canvas");

    const highPerfGl = canvas.getContext("webgl2", {
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
    });

    if (highPerfGl) {
      const renderer = readRenderer(highPerfGl);
      releaseProbeContext(highPerfGl);
      return {
        supported: true,
        webgl2Global,
        contextResult: "webgl2-high-perf",
        powerPreference: "high-performance",
        renderer,
      };
    }

    const defaultGl = canvas.getContext("webgl2");
    if (defaultGl) {
      const renderer = readRenderer(defaultGl);
      releaseProbeContext(defaultGl);
      return {
        supported: true,
        webgl2Global,
        contextResult: "webgl2-default",
        powerPreference: "default",
        renderer,
      };
    }

    const webgl1Gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
    if (webgl1Gl) {
      releaseProbeContext(webgl1Gl as WebGLRenderingContext);
      return {
        supported: false,
        webgl2Global,
        contextResult: "webgl1-only",
        powerPreference: "default",
        renderer: null,
        reason:
          "Only WebGL1 is available; WebGL2 context creation returned null (hardware acceleration may be disabled or GPU blocklisted).",
      };
    }

    return {
      supported: false,
      webgl2Global,
      contextResult: "none",
      powerPreference: "default",
      renderer: null,
      reason:
        "WebGL2 context creation returned null (hardware acceleration may be disabled in browser settings or blocked by GPU driver).",
    };
  } catch (error) {
    return {
      supported: false,
      webgl2Global,
      contextResult: "none",
      powerPreference: "default",
      renderer: null,
      reason: error instanceof Error ? error.message : "Unknown WebGL initialization error.",
    };
  }
}
