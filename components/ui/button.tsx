"use client";

import { type ComponentRenderProps } from "@json-render/react";

export function Button({ element, onAction }: ComponentRenderProps) {
  return (
    <button
      onClick={() => element.props.action && onAction?.(element.props.action)}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors"
    >
      {element.props.label}
    </button>
  );
}
