# 実装計画 — Employees

## 環境

- OutSystems 11 Personal Environment。Service Studio でアプリ `Employees` のモジュール `Employees` を開く。
- モデルの確認と変更は [outsystems11-mcp](https://github.com/OutSystems/outsystems11-mcp) 経由で行う。
- Playwright Test は Chromium で公開済みアプリを操作する。ベース URL は `/Employees/` まで含め、画面へ直接移動する場合は `./` から始まる相対パスを使う。

## 実装順

1. [README.md](README.md) の手順で Playwright を起動し、Service Studio MCP で対象モジュールを読み取れることを確認する。
2. Service Studio でログイン画面の有無と直接アクセスできる URL を確認する。公開済みアプリでログインできる状態を整え、`.env` の `EMPLOYEES_USERNAME` と `EMPLOYEES_PASSWORD` を使う共通処理を用意する。認証情報が欠ける場合は処理開始時に変数名だけを示して失敗させる。
3. TDD の開始前に、認証が必要な `EmployeesList` を既定の入口に設定し、`Employee` エンティティを作成する。Playwright でログイン後の画面遷移と見出しを確認する。
4. Service Studio でデモ用の架空の従業員を1件用意する。その氏名とメールアドレスが同じ行に表示されることを Playwright で検証する。Red を確認してから、既存の一覧画面に取得処理と行表示を追加して Green にする。
5. US2 の登録成功と入力エラーを受け入れ条件ごとにテストする。各 Red に対してフォーム、保存、一覧への遷移、入力検証を順に実装する。保存成功時は再読み込み後の一覧も検証する。
6. モデル変更ごとに Service Studio で検証と差分確認を行い、Personal Environment に公開してから同じテストを再実行する。

## テストデータ

一覧テスト用の架空レコードは、固定の氏名とメールアドレスで用意し、再実行に備えて残しておく。テストはそのレコードの行を特定して検証する。登録成功テストは実行ごとに一意のメールアドレスを使い、自分が作成した行を特定する。
