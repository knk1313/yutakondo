# My Web

ポートフォリオサイト。

## Tech Stack

- [Next.js 16](https://nextjs.org) 
- React 19
- TypeScript
- Tailwind CSS v4

## Getting Started

```bash
git clone --recurse-submodules <このリポジトリ>
# clone 済みなら: git submodule update --init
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
└── types/       # 型定義
```

サイトに表示する内容は `src/data/` 配下を編集する。

## デザイン（UIテンプレート）

見た目は [saas-ui-template](https://github.com/knk1313/saas-ui-template) の `lp` を git submodule（`vendor/saas-ui-template`）で参照している。

- コンポーネントは `@template/components/...` から import する（`tsconfig.json` の `paths`）。
- テンプレートは `'use client'` を持たない。フックを使うもの（`SiteHeader` など）を使う場合は、`'use client'` を付けたファイルで再エクスポートしてから import する。
- トークンは `src/app/globals.css` でテンプレートの `theme.css` を読み込み、フォントなどサイト固有の部分だけ上書きしている。
- テンプレートを更新するには `git submodule update --remote vendor/saas-ui-template` を実行し、submodule の参照をコミットする。
