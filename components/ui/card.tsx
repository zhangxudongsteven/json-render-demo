"use client";

import { type ComponentRenderProps } from "@json-render/react";

interface CardProps {
  title?: string;
}

export function Card({ element, children }: ComponentRenderProps) {
  const props = element.props as unknown as CardProps;
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      {props.title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          {props.title}
        </h3>
      )}
      {children}
    </div>
  );
}
