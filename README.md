# json-render Demo

这是一个使用 [json-render](https://github.com/vercel-labs/json-render) 的 Next.js 演示项目。

## 项目结构

```
json-render-demo/
├── app/
│   ├── api/generate/    # AI 生成 UI 的 API 路由
│   ├── page.tsx          # 主页面
│   ├── layout.tsx        # 根布局
│   └── globals.css       # 全局样式
├── components/ui/        # UI 组件注册表
│   ├── card.tsx
│   ├── button.tsx
│   ├── metric.tsx
│   ├── text.tsx
│   ├── grid.tsx
│   └── index.ts
├── lib/
│   └── catalog.ts        # 组件目录定义
└── package.json
```

## 功能特点

- 🎨 **约束式 UI 生成**：AI 只能使用你定义的组件
- 📊 **动态数据绑定**：通过 JSON Pointer 路径绑定数据
- 🔄 **流式渲染**：实时显示生成过程
- 🛡️ **类型安全**：使用 Zod schema 验证

## 快速开始

### 1. 安装依赖

```bash
npm install --legacy-peer-deps
```

### 2. 运行开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000)

## 核心概念

### 组件目录 (Catalog)

定义 AI 可以使用的组件：

```typescript
export const catalog = createCatalog({
  components: {
    Card: {
      props: z.object({
        title: z.string().optional(),
      }),
      hasChildren: true,
    },
    Metric: {
      props: z.object({
        label: z.string(),
        valuePath: z.string(),
        format: z.enum(["currency", "percent", "number"]),
      }),
    },
  },
  actions: {
    show_alert: {
      description: "显示提示框",
    },
  },
});
```

### 组件注册 (Registry)

实现实际的 React 组件：

```typescript
export function Card({ element, children }: ComponentRenderProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      {element.props.title && <h3>{element.props.title}</h3>}
      {children}
    </div>
  );
}
```

### 使用示例

```tsx
import {
  DataProvider,
  ActionProvider,
  Renderer,
  useUIStream,
} from "@json-render/react";

function Dashboard() {
  const { tree, send } = useUIStream({ api: "/api/generate" });

  return (
    <DataProvider initialData={{ revenue: 125000 }}>
      <ActionProvider
        handlers={{
          show_alert: (params) => alert(params.message),
        }}
      >
        <input onKeyDown={(e) => e.key === "Enter" && send(e.target.value)} />
        <Renderer tree={tree} registry={componentRegistry} />
      </ActionProvider>
    </DataProvider>
  );
}
```

## 扩展说明

### 添加新组件

1. 在 `components/ui/` 中创建组件文件
2. 在 `lib/catalog.ts` 中定义 schema
3. 在 `components/ui/index.ts` 中导出

### 接入真实 AI

修改 `app/api/generate/route.ts`，使用 AI SDK：

```typescript
import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';

export async function POST(req: Request) {
  const { prompt } = await req.json();

  const result = await streamText({
    model: openai('gpt-4o'),
    system: generateCatalogPrompt(catalog),
    prompt: \`生成 UI: \${prompt}\`,
  });

  return result.toAIStreamResponse();
}
```

## 技术栈

- Next.js 15
- React 19
- json-render 0.2
- Zod 4
- Tailwind CSS 3
- TypeScript 5

## License

MIT
