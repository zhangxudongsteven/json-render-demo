"use client";

import { type ComponentRenderProps } from "@json-render/react";

export function Card({ element, children }: ComponentRenderProps) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700">
      {element.props.title && (
        <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">
          {element.props.title}
        </h3>
      )}
      {children}
    </div>
  );
}
