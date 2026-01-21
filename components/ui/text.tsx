"use client";

import { type ComponentRenderProps } from "@json-render/react";

export function Text({ element }: ComponentRenderProps) {
  const Tag = element.props.variant === "h1" ? "h1" :
              element.props.variant === "h2" ? "h2" :
              element.props.variant === "h3" ? "h3" : "p";

  const className = {
    h1: "text-3xl font-bold",
    h2: "text-2xl font-semibold",
    h3: "text-xl font-semibold",
    p: "text-base",
  }[element.props.variant || "p"];

  return <Tag className={className}>{element.props.content}</Tag>;
}
