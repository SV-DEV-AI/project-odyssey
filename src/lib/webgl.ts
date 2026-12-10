export interface WebGLCapabilities {
  supported: boolean;
  renderer: string | null;
  reason?: string;
}

/**
 * Safely probes WebGL2 availability on the client without mutating DOM state.
 */
export function detectWebGL2(): WebGLCapabilities {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return { supported: false, renderer: null, reason: "SSR environment" };
  }

  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", {
      powerPreference: "high-performance",
      failIfMajorPerformanceCaveat: false,
    });

    if (!gl) {
      return {
        supported: false,
        renderer: null,
        reason: "WebGL2 context unavailable in this browser or hardware configuration.",
      };
    }

    const debugInfo = gl.getExtension("WEBGL_debug_renderer_info");
    const renderer = debugInfo
      ? (gl.getParameter(debugInfo.UNMASKED_RENDERER_WEBGL) as string)
      : "WebGL2 Enabled";

    const loseExt = gl.getExtension("WEBGL_lose_context");
    loseExt?.loseContext();

    return { supported: true, renderer };
  } catch (error) {
    return {
      supported: false,
      renderer: null,
      reason: error instanceof Error ? error.message : "Unknown WebGL initialization error.",
    };
  }
}
