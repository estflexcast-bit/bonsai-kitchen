# BONSAI KITCHEN — お名前.com レンタルサーバー 移管手順

Netlify（静的ファイルのCLIアップロード運用）から、お名前.com レンタルサーバーへ
ホスティングごと移す手順。ドメイン `bonsaikitchen-takamatsu.jp` は既にお名前.com管理のため
**レジストラ移管は不要**。やることは「サーバー契約 → ビルド → FTPアップロード → ドメイン紐付け → SSL → 切替」。

前提: このサイトは Next.js の静的書き出し（`output: "export"` / `trailingSlash: true`）。
ビルドすると `out/` に素のHTML/CSS/JSが出る。サーバー側にNodeは不要（置くのは静的ファイルのみ）。

---

## 0. ビルド用のPCを用意（要 Node.js）
この作業PCにNodeが無い場合、Nodeの入ったPC（7/20にNetlify CLIでデプロイしたPCでもよい）で行う。

```bash
cd bento-shop
npm install        # 初回のみ
npm run build      # out/ が生成される（今回のメニュー変更込み）
```

生成物: `out/` の中身一式（index.html, menu/, news/, order/, access/, _next/, logo.png, washi-bg.png 等）

---

## 1. お名前.com レンタルサーバーを契約（お客様操作）
- お名前.com Navi → レンタルサーバー（RSプラン等）を申込み
- コントロールパネルで **FTPアカウント情報**（ホスト名・ユーザー・パスワード）を確認

## 2. 独自ドメインをサーバーに紐付け（お客様操作）
- レンタルサーバーの管理画面で「ドメイン設定」→ `bonsaikitchen-takamatsu.jp` を追加
- お名前.com Navi の **ネームサーバー設定** で、当該ドメインのNSを
  レンタルサーバー指定のもの（管理画面に表示される値）に変更
  - ※現在はNetlify向けにDNSが向いている。ここを切り替えると公開先がサーバーに移る
  - 反映に最大72時間（通常は数十分〜数時間）

## 3. ファイルをアップロード（FTP。お客様操作／FTPソフト例: FileZilla）
- 接続先ドキュメントルート（例: `public_html/` や `www/`）へ、
  **`out/` の"中身"** をアップロード（`out` フォルダごとではなく中身を直下に）
- あわせて `deploy/.htaccess` を同じドキュメントルート直下に置く
  - 404ページ・DirectoryIndex・（SSL有効後の）HTTPS強制用

## 4. 無料SSLを有効化（お客様操作）
- レンタルサーバー管理画面 → 無料SSL（Let's Encrypt）を対象ドメインで発行・有効化
- 有効化・反映後、`.htaccess` の「HTTPS強制」ブロックのコメントを外して再アップロード

## 5. 動作確認
- `https://bonsaikitchen-takamatsu.jp/` 表示、各ページ（/menu/ /news/ /order/ /access/）遷移
- 画像（ロゴ・和紙背景）、Googleマップ、LINEボタン、電話リンク
- 存在しないURLで404ページが出るか

## 6. 切替・後片付け
- 表示が問題なければ移管完了。Netlify側のサイトは残しても課金影響は小さいが、
  不要ならNetlifyのプロジェクトを削除してよい（※先に新サーバーで完全動作確認してから）

---

## 更新運用（移管後）
今後メニュー等を変えたら:
```bash
npm run build            # out/ を作り直す
# out/ の中身をFTPで上書きアップロード（差分でも全体でも可）
```
Netlify CLI は不要になる。

## 補足・注意
- URLが `/menu` → `/menu/`（末尾スラッシュ）に変わる（Apache配信のため）。
  既存の被リンク/インデックスは自動で新URLへ301されるので実害はほぼ無い。
- `netlify.toml` はお名前.com運用では未使用（残しておいても害はない）。
- サーバーにNodeを置く必要はない（静的ファイルのみ）。
