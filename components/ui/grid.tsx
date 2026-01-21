"use client";

import { type ComponentRenderProps } from "@json-render/react";

interface GridProps {
  cols?: number;
}

export function Grid({ element, children }: ComponentRenderProps) {
  const props = element.props as unknown as GridProps;
  const cols = props.cols || 2;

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
