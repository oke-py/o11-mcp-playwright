# o11-mcp-playwright

OutSystems Advent Calendar 2026 Day 7 用のデモ。OutSystems 11 Personal Environment の [Employees](https://personal-5sidmxe8.outsystemscloud.com/Employees) を題材に、outsystems11-mcp と Playwright で従業員一覧・登録を TDD で作る。

## Playwright

Node.js 22、24、26 のいずれかの系列の最新版を使用する。

```sh
npm ci
PLAYWRIGHT_BROWSERS_PATH=0 npx playwright install chromium
npm run test:smoke
```

Chromium は `node_modules` にインストールする。スモークテストはローカルで Chromium の起動と描画を検証する。

| コマンド | 動作 |
| --- | --- |
| `npm run test:headed` | Chromium のウィンドウを表示して全テストを実行する。 |
| `npm run test:headless` または `npm test` | ヘッドレスで全テストを実行する。 |
| `npm run test:report` | 全テストを実行し、Playwright 標準の HTML レポートを `playwright-report/` に生成する。 |
| `npm run report:show` | 生成済みの HTML レポートをブラウザで開く。 |

テスト終了時のスクリーンショットは、成功・失敗ともに `test-results/` に保存する。

TDD の開始地点には、ログイン後に表示する一覧画面の枠と `Employee` エンティティがある。公開済みの `/Employees/` は既定の画面 `EmployeesList` を表示する。

アプリにログインするテスト用に `.env.example` を `.env` にコピーし、`EMPLOYEES_USERNAME` と `EMPLOYEES_PASSWORD` にアプリユーザーの値を設定する。Playwright は設定ファイルの隣の `.env` を読み込む。`npm test` を実行すると、既存のログイン画面から一覧へ遷移して「従業員一覧」の見出しが表示されることを確認できる。

## Service Studio MCP

1. Service Studio で Personal Environment に接続し、アプリ・モジュールともに `Employees` を開く。
2. `Edit > MCP Server` でサーバーを起動する。
3. Codex 向けのスキルを導入する。このリポジトリの [MCP 設定](.codex/config.toml) は既定のローカル URL を使用する。Service Studio に表示されるポートが異なる場合は設定を合わせる。スキルの導入手順は [outsystems11-mcp の Codex セットアップ](https://github.com/OutSystems/outsystems11-mcp/blob/main/setup-docs/codex.md) を参照する。
4. 新しい Codex セッションで接続を許可し、開いているモジュールのデータモデルを読み取れることを確認する。

開発の進め方は [AGENTS.md](AGENTS.md)、受け入れ条件は [spec.md](spec.md)、作業順は [tasks.md](tasks.md) を参照する。
