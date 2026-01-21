"use client";

import { type ComponentRenderProps } from "@json-render/react";

export function Grid({ element, children }: ComponentRenderProps) {
  const cols = element.props.cols || 2;

  return (
    <div
      className="grid gap-4"
      style={{
        gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
      }}
    >
      {children}
    </div>
  );
}
