"use client";

import { type ComponentRenderProps } from "@json-render/react";

interface TextProps {
  content: string;
  variant?: "h1" | "h2" | "h3" | "p";
}

export function Text({ element }: ComponentRenderProps) {
  const props = element.props as unknown as TextProps;
  const Tag = props.variant === "h1" ? "h1" :
              props.variant === "h2" ? "h2" :
              props.variant === "h3" ? "h3" : "p";

  const className = {
    h1: "text-3xl font-bold",
    h2: "text-2xl font-semibold",
    h3: "text-xl font-semibold",
    p: "text-base",
  }[props.variant || "p"];

  return <Tag className={className}>{props.content}</Tag>;
}
