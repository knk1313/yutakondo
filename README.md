# My Web

ポートフォリオサイト。

## Tech Stack

- [Next.js 16](https://nextjs.org) 
- React 19
- TypeScript
- Tailwind CSS v4

## Getting Started

```bash
git clone <このリポジトリ>
npm install
npm run dev
```

[http://localhost:3000](http://localhost:3000) を開く。

## Scripts

| Command | 内容 |
| --- | --- |
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | プロダクションビルド |
| `npm run start` | ビルド済みサーバー起動 |
| `npm run lint` | ESLint 実行 |

## Project Structure

```
src/
├── app/         # App Router (page.tsx, layout.tsx)
├── components/  # UI コンポーネント
├── data/        # プロフィール / 活動データ
├── template/    # UIテンプレートからコピーした部品とトークン
└── types/       # 型定義
```

サイトに表示する内容は `src/data/` 配下を編集する。

## デザイン（UIテンプレート）

見た目は、非公開のリポジトリ saas-ui-template の `lp` から、使う部品とトークンだけを `src/template/` にコピーしている。非公開の submodule は Vercel のビルドで読み込めないため、参照ではなくコピーにしている。

- コンポーネントは `@template/components/...` から import する（`tsconfig.json` の `paths`）。
- テンプレートは `'use client'` を持たない。フックを使うものを追加でコピーする場合は、`'use client'` を付けたファイルで再エクスポートしてから import する。
- トークンは `src/app/globals.css` で `src/template/theme.css` を読み込み、フォントなどサイト固有の部分だけ上書きしている。
- テンプレート側の変更は自動では届かない。取り込むときは、`lp/src/components/` と `lp/src/styles/theme.css` の該当ファイルをコピーし直す。
