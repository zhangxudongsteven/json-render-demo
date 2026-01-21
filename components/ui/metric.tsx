"use client";

import { type ComponentRenderProps } from "@json-render/react";
import { useDataValue } from "@json-render/react";

export function Metric({ element }: ComponentRenderProps) {
  const value = useDataValue(element.props.valuePath);

  const formatValue = (val: unknown) => {
    if (val === undefined || val === null) return "—";

    switch (element.props.format) {
      case "currency":
        return new Intl.NumberFormat("zh-CN", {
          style: "currency",
          currency: "CNY",
        }).format(Number(val));
      case "percent":
        return new Intl.NumberFormat("zh-CN", {
          style: "percent",
          minimumFractionDigits: 1,
        }).format(Number(val));
      case "number":
        return new Intl.NumberFormat("zh-CN").format(Number(val));
      default:
        return String(val);
    }
  };

  return (
    <div className="text-center">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
        {element.props.label}
      </p>
      <p className="text-3xl font-bold text-gray-900 dark:text-white">
        {formatValue(value)}
      </p>
    </div>
  );
}
