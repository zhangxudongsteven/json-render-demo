import { createCatalog } from "@json-render/core";
import { z } from "zod";

export const catalog = createCatalog({
  name: "Demo UI Catalog",
  components: {
    Card: {
      props: z.object({
        title: z.string().optional(),
      }),
      hasChildren: true,
    },
    Button: {
      props: z.object({
        label: z.string(),
        action: z
          .object({
            name: z.string(),
          })
          .optional(),
      }),
    },
    Metric: {
      props: z.object({
        label: z.string(),
        valuePath: z.string(),
        format: z.enum(["currency", "percent", "number"]),
      }),
    },
    Text: {
      props: z.object({
        content: z.string(),
        variant: z.enum(["h1", "h2", "h3", "p"]).default("p"),
      }),
    },
    Grid: {
      props: z.object({
        cols: z.number().default(2),
      }),
      hasChildren: true,
    },
  },
  actions: {
    show_alert: {
      description: "显示一个提示框",
      params: z.object({
        message: z.string(),
      }),
    },
    refresh_data: {
      description: "刷新数据",
    },
  },
});

export function generateCatalogPrompt() {
  return `
# 可用组件

## Card
卡片容器，可以包含其他组件
- title (可选): 卡片标题

## Button
按钮组件
- label: 按钮文本
- action (可选): 点击时执行的动作

## Metric
指标展示组件
- label: 指标名称
- valuePath: 数据路径，如 /data/revenue
- format: 格式化方式 (currency/percent/number)

## Text
文本组件
- content: 文本内容
- variant: 样式类型 (h1/h2/h3/p)

## Grid
网格布局容器
- cols: 列数 (默认 2)

## 可用动作
- show_alert: 显示提示框
- refresh_data: 刷新数据

# 数据结构
当前可用数据：
{
  "revenue": 125000,
  "growth": 0.15,
  "customers": 1234,
  "orders": 567
}
`;
}
