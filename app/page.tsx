"use client";

import { useState } from "react";
import {
  DataProvider,
  ActionProvider,
  VisibilityProvider,
  Renderer,
  useUIStream,
} from "@json-render/react";
import { componentRegistry } from "@/components/ui";

const INITIAL_DATA = {
  revenue: 125000,
  growth: 0.15,
  customers: 1234,
  orders: 567,
};

const ACTION_HANDLERS = {
  show_alert: (params: { message?: string }) => {
    alert(params.message || "操作执行成功！");
  },
  refresh_data: () => {
    alert("数据已刷新！");
  },
};

function DashboardContent() {
  const [prompt, setPrompt] = useState("");
  const { tree, isStreaming, error, send, clear } = useUIStream({
    api: "/api/generate",
    onError: (err) => console.error("Generation error:", err),
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    await send(prompt, { data: INITIAL_DATA });
  };

  const examples = [
    "创建一个包含收入和客户数的仪表盘",
    "显示增长率和订单数的网格布局",
    "一个包含标题和三个指标的卡片",
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            json-render Demo
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            通过 AI 生成 UI，约束在你的组件目录中
          </p>
        </header>

        <form onSubmit={handleSubmit} className="mb-6">
          <div className="flex gap-2 mb-3">
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="描述你想要的界面..."
              disabled={isStreaming}
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              disabled={isStreaming || !prompt.trim()}
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white rounded-lg font-medium transition-colors"
            >
              {isStreaming ? "生成中..." : "生成"}
            </button>
            {tree && tree.root && (
              <button
                type="button"
                onClick={clear}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                清除
              </button>
            )}
          </div>

          <div className="flex flex-wrap gap-2">
            {examples.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setPrompt(ex)}
                className="px-3 py-1 text-sm bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
        </form>

        {error && (
          <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400">
            {error.message}
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700 min-h-[300px]">
          {!tree || !tree.root ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-12">
              输入提示词开始生成 UI
            </div>
          ) : (
            <Renderer
              tree={tree}
              registry={componentRegistry}
              loading={isStreaming}
            />
          )}
        </div>

        {tree && tree.root && (
          <details className="mt-4">
            <summary className="cursor-pointer text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white">
              查看 JSON
            </summary>
            <pre className="mt-2 p-4 bg-gray-100 dark:bg-gray-900 rounded-lg text-xs overflow-auto text-gray-800 dark:text-gray-200">
              {JSON.stringify(tree, null, 2)}
            </pre>
          </details>
        )}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <DataProvider initialData={INITIAL_DATA}>
      <ActionProvider handlers={ACTION_HANDLERS}>
        <VisibilityProvider>
          <DashboardContent />
        </VisibilityProvider>
      </ActionProvider>
    </DataProvider>
  );
}
