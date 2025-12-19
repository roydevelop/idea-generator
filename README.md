# アイデアジェネレーター - React Native版

言葉をランダムに組み合わせて、新しいアイデアや発想を生み出すReact Nativeアプリです。

## 機能

- 💡 ランダムな言葉の組み合わせでアイデアを生成
- ⚙️ 組み合わせパターンの選択（シンプル/ミディアム/複雑）
- 📝 説明文の表示/非表示切り替え
- 📚 生成履歴の保存と表示（最大20件）
- 💾 AsyncStorageを使用したローカルストレージでの履歴保持
- 📱 iOS/Android対応のレスポンシブデザイン

## セットアップ

### 必要な環境

- Node.js (v14以上)
- npm または yarn
- Expo CLI

### インストール

```bash
# 依存関係のインストール
npm install

# または
yarn install
```

### 実行

```bash
# 開発サーバーを起動
npm start

# iOSシミュレーターで実行
npm run ios

# Androidエミュレーターで実行
npm run android

# Webブラウザで実行
npm run web
```

## プロジェクト構造

```
idea-generator-rn/
├── App.js              # メインアプリケーションコンポーネント
├── package.json        # 依存関係とスクリプト
├── app.json           # Expo設定ファイル
└── README.md          # このファイル
```

## 使用技術

- React Native
- Expo
- AsyncStorage (@react-native-async-storage/async-storage)
- React Native Picker Select

## ライセンス

MIT

