# Employees 開発ガイド

OutSystems Advent Calendar 2026 Day 7 のデモ。OutSystems 11 Personal Environment 上のアプリとモジュールはともに `Employees`。outsystems11-mcp でモデルを変更し、Playwright で公開済みアプリの振る舞いを検証する。

対象アプリは [Employees](https://personal-5sidmxe8.outsystemscloud.com/Employees)。現段階では従業員一覧・登録の TDD を始めるための準備を扱う。

## 文書の役割

| 文書 | 役割 |
| --- | --- |
| [spec.md](spec.md) | ユーザーストーリーと受け入れ条件。テストが証明する振る舞いを定める。 |
| [plan.md](plan.md) | 環境、実装順、Playwright と Service Studio MCP の使い方を定める。 |
| [data-model.md](data-model.md) | 後続で実装するエンティティ、属性、制約を定める。 |
| [tasks.md](tasks.md) | 受け入れ条件に対応した作業順と進捗を管理する。 |

## TDD の進め方

機能の TDD は、`Employee` エンティティとログイン後の一覧画面が公開済みで、Playwright のログイン遷移テストが通る状態から始める。

1. **Red** — `tasks.md` から受け入れ条件を一つ選ぶ。Playwright で画面を操作し、ユーザーに見える結果を検証するテストを `tests/` に追加する。公開済みアプリに対して実行し、機能不足が原因で失敗することを確認する。ログイン失敗や接続エラーは先に解消する。
2. **Green** — Service Studio で開いている対象が `Employees` であることを確認する。MCP で現行モデルを読み、テストを通す最小の変更を適用する。差分と検証結果を確認し、マージして Personal Environment に公開する。同じテストを再実行する。
3. **Refactor** — テストで保証した振る舞いを保ちながらモデルとテストの重複を整理する。モデルを変更した場合は再公開し、`npm test` で回帰を確認して `tasks.md` を更新する。

ブラウザーではラベルやロールで要素を指定する。登録テストは実行ごとに識別できる架空の従業員データを用いる。アプリユーザーの認証情報は Git 管理外の `.env` に置き、ログや文書に出力しない。初回セットアップは [README.md](README.md) を参照する。
