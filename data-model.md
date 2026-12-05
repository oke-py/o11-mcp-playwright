# データモデル — Employee

`Employees` モジュールの TDD 開始時に用意するエンティティ。実装や変更の際は Service Studio MCP で現行モデルを確認する。

| 属性 | OutSystems 型 | 必須 | 制約 |
| --- | --- | --- | --- |
| `Id` | Long Integer | はい | 自動採番の主キー。 |
| `Name` | Text（100） | はい | 氏名。前後の空白を除いた値が空なら入力エラー。 |
| `Email` | Email（上限 250） | はい | メールアドレス。前後の空白を除いた値を保存し、空欄と形式エラーを拒否する。 |

登録は入力を検証してから新規レコードを作成する。一覧は保存済みの `Name` と `Email` を表示する。

型の詳細は [OutSystems 11 のデータベース型](https://success.outsystems.com/Documentation/11/Reference/OutSystems_Language/Data/Database_Reference/Database_Data_Types/) を参照する。
