// .eslintrc.js
module.exports = {
  // 指定环境
  env: {
    browser: true,
    es2021: true,
    node: true,
  },
  // 继承的规则配置
  extends: [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react/recommended", // 如果需要 react 规则
    "plugin:react-hooks/recommended", // 如果需要 hooks 规则
    "plugin:prettier/recommended",
  ],
  // 解析器
  parser: "@typescript-eslint/parser",
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module",
    ecmaFeatures: {
      jsx: true,
    },
  },
  plugins: ["@typescript-eslint", "react"],
  // 你的自定义规则
  rules: {
    // 举例：关闭 any 类型的警告
    "@typescript-eslint/no-explicit-any": "off",
    // 举例：React 17+ 不需要引入 React
    "react/react-in-jsx-scope": "off",
  },
  settings: {
    react: {
      version: "detect", // 自动检测 React 版本
    },
  },
};
