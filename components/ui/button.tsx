"use client";

import { type ComponentRenderProps } from "@json-render/react";

interface ButtonProps {
  label: string;
  action?: { name: string; [key: string]: any };
}

export function Button({ element, onAction }: ComponentRenderProps) {
  const props = element.props as unknown as ButtonProps;
  return (
    <button
      onClick={() => props.action && onAction?.(props.action as any)}
      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium transition-colors"
    >
      {props.label}
    </button>
  );
}
