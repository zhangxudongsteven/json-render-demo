import { NextRequest, NextResponse } from "next/server";

// 简化的示例：返回预设的 UI 树
// 实际使用时可以接入 AI SDK（如 OpenAI）

const MOCK_TREES: Record<string, any> = {
  收入: {
    root: "card1",
    elements: {
      card1: {
        key: "card1",
        type: "Card",
        props: { title: "业务仪表盘" },
        children: ["text1", "grid1"],
      },
      text1: {
        key: "text1",
        type: "Text",
        props: { content: "欢迎查看您的业务数据", variant: "p" },
      },
      grid1: {
        key: "grid1",
        type: "Grid",
        props: { cols: 2 },
        children: ["metric1", "metric2", "metric3", "metric4"],
      },
      metric1: {
        key: "metric1",
        type: "Metric",
        props: {
          label: "总收入",
          valuePath: "/revenue",
          format: "currency",
        },
      },
      metric2: {
        key: "metric2",
        type: "Metric",
        props: {
          label: "增长率",
          valuePath: "/growth",
          format: "percent",
        },
      },
      metric3: {
        key: "metric3",
        type: "Metric",
        props: {
          label: "客户数",
          valuePath: "/customers",
          format: "number",
        },
      },
      metric4: {
        key: "metric4",
        type: "Metric",
        props: {
          label: "订单数",
          valuePath: "/orders",
          format: "number",
        },
      },
    },
  },
  卡片: {
    root: "card1",
    elements: {
      card1: {
        key: "card1",
        type: "Card",
        props: { title: "数据概览" },
        children: ["grid1"],
      },
      grid1: {
        key: "grid1",
        type: "Grid",
        props: { cols: 3 },
        children: ["metric1", "metric2", "metric3"],
      },
      metric1: {
        key: "metric1",
        type: "Metric",
        props: {
          label: "收入",
          valuePath: "/revenue",
          format: "currency",
        },
      },
      metric2: {
        key: "metric2",
        type: "Metric",
        props: {
          label: "增长",
          valuePath: "/growth",
          format: "percent",
        },
      },
      metric3: {
        key: "metric3",
        type: "Metric",
        props: {
          label: "客户",
          valuePath: "/customers",
          format: "number",
        },
      },
    },
  },
  网格: {
    root: "grid1",
    elements: {
      grid1: {
        key: "grid1",
        type: "Grid",
        props: { cols: 2 },
        children: ["metric1", "metric2"],
      },
      metric1: {
        key: "metric1",
        type: "Metric",
        props: {
          label: "增长率",
          valuePath: "/growth",
          format: "percent",
        },
      },
      metric2: {
        key: "metric2",
        type: "Metric",
        props: {
          label: "订单数",
          valuePath: "/orders",
          format: "number",
        },
      },
    },
  },
};

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    // 根据提示词选择合适的预设模板
    let selectedTree = MOCK_TREES["收入"];

    if (prompt.includes("网格") && prompt.includes("增长") && prompt.includes("订单")) {
      selectedTree = MOCK_TREES["网格"];
    } else if (prompt.includes("客户") || prompt.includes("订单")) {
      selectedTree = MOCK_TREES["卡片"];
    }

    // 模拟流式响应
    const encoder = new TextEncoder();
    const stream = new ReadableStream({
      async start(controller) {
        // 发送完整的树
        const jsonStr = JSON.stringify(selectedTree);
        const patches = convertToPatches(selectedTree);

        for (const patch of patches) {
          controller.enqueue(encoder.encode(JSON.stringify(patch) + "\n"));
          await new Promise((resolve) => setTimeout(resolve, 50));
        }

        controller.close();
      },
    });

    return new NextResponse(stream, {
      headers: {
        "Content-Type": "application/json",
        "Transfer-Encoding": "chunked",
      },
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json({ error: "生成失败" }, { status: 500 });
  }
}

// 将树转换为 JSON Patch 操作
function convertToPatches(tree: any): any[] {
  const patches: any[] = [];

  // 首先设置根节点
  patches.push({
    op: "set",
    path: "/root",
    value: tree.root,
  });

  // 然后逐个添加元素
  for (const [key, element] of Object.entries(tree.elements)) {
    patches.push({
      op: "add",
      path: `/elements/${key}`,
      value: element,
    });
  }

  return patches;
}
