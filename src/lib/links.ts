// 网站推荐数据。想加新网站时，在对应分类的数组里加一项即可，
// 或者新增一个 { category: '分类名', items: [...] } 对象来开一个新分类。
export interface LinkEntry {
  name: string;
  url: string;
  description: string;
}

export interface LinkGroup {
  category: string;
  items: LinkEntry[];
}

export const LINK_GROUPS: LinkGroup[] = [
  {
    category: '洛谷',
    items: [
      { name: '洛谷', url: 'https://www.luogu.com.cn/', description: '国内主流的 OI / 算法竞赛学习与在线评测社区。' },
      {
        name: 'Luogu Saver',
        url: 'https://github.com/laikit-dev/luogu-saver',
        description: '开源的洛谷内容存档工具，这个博客页面的排版参考了它的 README。',
      },
    ],
  },
  {
    category: '编程类网站',
    items: [
      { name: 'Codeforces', url: 'https://codeforces.com/', description: '国际知名的算法竞赛平台，常年有排位赛。' },
      { name: 'GitHub', url: 'https://github.com/', description: '代码托管与开源协作平台，这个博客本身也放在这里。' },
      { name: 'OI Wiki', url: 'https://oi-wiki.org/', description: '算法竞赛知识整理，覆盖数据结构、算法和各类专题。' },
      { name: '力扣 LeetCode', url: 'https://leetcode.cn/', description: '面向工程面试和日常练习的算法刷题平台。' },
      { name: 'cppreference', url: 'https://zh.cppreference.com/', description: 'C++ 标准库权威参考文档，中文翻译质量很高。' },
    ],
  },
];
