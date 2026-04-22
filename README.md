# 睡眠质量分析 (Sleep Quality Analyzer)

一个基于 React + TypeScript + Chart.js 的睡眠质量追踪和分析工具。

## 功能特点

- 记录每日睡眠数据（入睡时间、起床时间、睡眠质量）
- 自动计算睡眠时长
- 可视化图表展示睡眠趋势
- 睡眠质量分布统计
- 本地数据持久化存储
- 响应式设计，支持移动端

## 技术栈

- React 18
- TypeScript
- Chart.js + react-chartjs-2
- Vite
- LocalStorage 数据持久化

## 安装使用

```bash
# 安装依赖
npm install

# 开发模式
npm run dev

# 构建
npm run build
```

## 使用说明

1. 输入入睡时间和起床时间，系统自动计算睡眠时长
2. 使用滑块评估睡眠质量（1-10分）
3. 添加备注记录特殊情况
4. 查看图表分析睡眠趋势
5. 所有数据自动保存到本地浏览器

## 睡眠质量评估标准

- 8-10分：优秀
- 6-7分：良好
- 4-5分：一般
- 1-3分：较差
