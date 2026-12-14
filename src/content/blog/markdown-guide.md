---
title: Markdown 语法示例
description: 本博客支持的洛谷扩展语法与 VS Code 预览语法。
pubDate: 2026-12-14
tags: [示例]
---

## 基础语法

*斜体*、**粗体**、~~删除线~~、`行内代码`、<https://www.luogu.com.cn/>

行末反斜杠换行\
这是下一行。

- [x] 已完成
- [ ] 未完成

## 数学公式

行内公式 $a^2+b^2=c^2$，独立公式：

$$\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$$

## 代码块

```cpp line-numbers lines=4-5
#include <iostream>
using namespace std;
int main() {
  int a, b;
  cin >> a >> b;
  cout << a + b << endl;
}
```

## 表格

| 题目 | 难度 | 分值 |
|:-:|:-:|:-:|
| A | 入门 | 100 |
| B | ^ | 200 |
| 合计 | < | 300 |

::cute-table{tuack}
| 测试点 | $n$ | 特殊性质 |
|:-:|:-:|:-:|
| 1 | $10$ | 无 |
| 2 | ^ | ^ |

## 折叠框

::::info[提示，标题里可以写公式 $O(n)$]{open}
默认展开的内容。

:::success[嵌套的折叠框]
内层内容。
:::
::::

:::warning[警告]
默认折叠。
:::

:::error[错误]
默认折叠。
:::

## 对齐与引言

:::align{center}
居中的文字
:::

:::align{right}
居右的文字
:::

:::epigraph[北大学长]
谁不听课拉出去斩了。
:::

## 提示框

> [!TIP]
> GitHub 风格的提示框。

## Mermaid

```mermaid
graph LR
  A[写 Markdown] --> B[提交] --> C[自动部署]
```

## Bilibili 视频

![示例视频](bilibili:BV1GJ411x7h7)
