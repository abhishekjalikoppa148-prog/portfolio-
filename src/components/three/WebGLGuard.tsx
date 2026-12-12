"use client";

import React, { Component, ReactNode, useSyncExternalStore } from "react";

interface GuardProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface BoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<GuardProps, BoundaryState> {
  state: BoundaryState = { hasError: false };

  static getDerivedStateFromError(): BoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

let cachedWebGLSupport: boolean | null = null;

function checkWebGLSupport(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

const emptySubscribe = () => () => {};

export function WebGLGuard({ children, fallback }: GuardProps) {
  const supported = useSyncExternalStore(
    emptySubscribe,
    checkWebGLSupport,
    () => false
  );

  if (!supported) {
    return <>{fallback}</>;
  }

  return <CanvasErrorBoundary fallback={fallback}>{children}</CanvasErrorBoundary>;
}
