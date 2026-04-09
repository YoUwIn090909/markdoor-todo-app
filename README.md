# Todo App

Markdoor面接前タスクとして作成したTodo管理アプリケーションです。
FastAPIを用いたバックエンド設計・実装を重視し、最小限のフロントエンドを実装しています。

## 概要

本アプリは、タスクの作成・一覧表示・更新・削除・状態管理（完了 / 未完了）を行うシンプルなTodoアプリです。
ユーザーがタスクを効率的に管理できることを目的としています。

## 使用技術

### バックエンド

* Python
* FastAPI
* SQLAlchemy
* SQLite

### フロントエンド

* HTML
* CSS
* JavaScript

## 実装済み機能

* タスクの作成（タイトル必須・詳細任意）
* タスク一覧表示
* タスク編集（タイトル・詳細）
* タスク削除（削除前確認あり）
* 完了 / 未完了の切り替え
* フィルタ表示（全件 / 未完了 / 完了済み）
* SQLiteによるデータ永続化
* 入力バリデーション（タイトル必須）
* 操作時のフィードバック表示

## セットアップ手順

### 1. ライブラリのインストール

```bash
python -m pip install fastapi uvicorn sqlalchemy pydantic
```

### 2. バックエンド起動

```bash
python -m uvicorn backend.app.main:app --reload
```

以下にアクセスして動作確認できます。

* APIトップ
  `http://127.0.0.1:8000`

* Swagger UI
  `http://127.0.0.1:8000/docs`

### 3. フロントエンド起動

別ターミナルで以下を実行します。

```bash
python -m http.server 5500
```

ブラウザで以下を開きます。

```text
http://127.0.0.1:5500/frontend
```

## API仕様（主要エンドポイント）

| メソッド   | エンドポイント            | 内容      |
| ------ | ------------------ | ------- |
| GET    | /tasks             | タスク一覧取得 |
| POST   | /tasks             | タスク作成   |
| PUT    | /tasks/{id}        | タスク更新   |
| PATCH  | /tasks/{id}/toggle | 完了状態切替  |
| DELETE | /tasks/{id}        | タスク削除   |

## ディレクトリ構成

```text
TODO_APP/
├── backend/
│   └── app/
│       ├── main.py
│       ├── database.py
│       ├── models.py
│       ├── schemas.py
│       └── crud.py
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── README.md
```

## 工夫した点

* FastAPIの責務を以下のように分割し、保守性を向上させた

  * `models.py`（DB構造）
  * `schemas.py`（データバリデーション）
  * `crud.py`（DB操作）
  * `main.py`（APIルーティング）
* フロントエンドは最小限に抑え、バックエンド設計・実装に注力した
* SQLiteを採用し、環境構築なしで動作可能な構成とした
* タイトル必須のバリデーションや削除確認を実装し、ユーザビリティを向上させた
* CORS設定を追加し、フロントエンドとの通信を可能にした

## 未実装機能（今後の拡張）

* ユーザー認証機能
* マルチユーザー対応
* 通知機能
* カレンダー連携
* テストコード
* Dockerによる環境構築

## 備考

本課題では、フロントエンドよりもバックエンドの設計・実装を重視して開発を行いました。
