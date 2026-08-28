# =============================================================
#  BONSAI KITCHEN -> お名前.com レンタルサーバー アップロード
#  out/ の中身をFTP(FTPS)でサーバーへ同期アップロードします。
#  パスワードは実行時に入力する方式で、ファイルには保存しません。
# =============================================================

$ErrorActionPreference = 'Stop'

# --- WinSCP.com の場所（winget導入の既定パス。無ければ探索） ---
$winscp = 'C:\Users\karei\AppData\Local\Programs\WinSCP\WinSCP.com'
if (-not (Test-Path $winscp)) {
  $winscp = Get-ChildItem "$env:LOCALAPPDATA\Programs", "${env:ProgramFiles(x86)}", "$env:ProgramFiles" `
    -Filter 'WinSCP.com' -Recurse -Depth 3 -ErrorAction SilentlyContinue | Select-Object -First 1 -ExpandProperty FullName
}
if (-not $winscp) { Write-Host 'WinSCP.com が見つかりません。' -ForegroundColor Red; Read-Host 'Enterで終了'; exit 1 }

# --- アップロードするローカルフォルダ（このスクリプトの一つ上の out/） ---
$localDir = (Resolve-Path (Join-Path $PSScriptRoot '..\out')).Path
if (-not (Test-Path (Join-Path $localDir 'index.html'))) {
  Write-Host 'out\index.html が見つかりません。先に npm run build でビルドしてください。' -ForegroundColor Red
  Read-Host 'Enterで終了'; exit 1
}

Write-Host '==== お名前.com アップロード設定 ====' -ForegroundColor Cyan
Write-Host ('アップロード元: ' + $localDir)
Write-Host ''

# --- 接続情報の入力（お名前.com レンタルサーバー管理画面の値） ---
Write-Host 'プロトコル: 1=FTPS(推奨/暗号化)  2=FTP(平文)'
$proto  = Read-Host ' 番号を入力 [既定 1]'
$scheme = if ($proto -eq '2') { 'ftp' } else { 'ftpes' }

$ftpHost = Read-Host 'FTPサーバー(ホスト名)'
$port    = Read-Host 'ポート [空Enterで 21]'
if ([string]::IsNullOrWhiteSpace($port)) { $port = '21' }
$user    = Read-Host 'FTPユーザー名'
$secPwd  = Read-Host 'FTPパスワード' -AsSecureString
$remote  = Read-Host 'アップロード先フォルダ [空Enterで /public_html]'
if ([string]::IsNullOrWhiteSpace($remote)) { $remote = '/public_html' }

Write-Host ''
Write-Host 'ミラー同期(サーバー側の余分なファイルを削除して完全一致)にしますか？'
$mirrorAns = Read-Host ' y=ミラー / n=追加更新のみ [既定 n]'
$mirror = ($mirrorAns -eq 'y')
if ($mirror) { $modeText = 'ミラー(削除あり)' } else { $modeText = '追加更新のみ' }

# --- パスワードを一時的に平文化してURLエンコード（メモリ上のみ・保存なし） ---
$bstr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secPwd)
try   { $plainPwd = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($bstr) }
finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($bstr) }
$encUser = [uri]::EscapeDataString($user)
$encPwd  = [uri]::EscapeDataString($plainPwd)

$openCmd = 'open ' + $scheme + '://' + $encUser + ':' + $encPwd + '@' + $ftpHost + ':' + $port + '/'
if ($scheme -eq 'ftpes') { $openCmd = $openCmd + ' -certificate=' + '"*"' }
if ($mirror) { $syncOpts = '-mirror -criteria=time' } else { $syncOpts = '-criteria=time' }
$syncCmd = 'synchronize remote ' + $syncOpts + ' "' + $localDir + '" "' + $remote + '"'
$logPath = Join-Path $PSScriptRoot 'upload.log'

Write-Host ''
Write-Host '---- 実行内容 ----' -ForegroundColor Yellow
Write-Host ('接続 : ' + $scheme + '://' + $user + '@' + $ftpHost + ':' + $port)
Write-Host ('元   : ' + $localDir)
Write-Host ('先   : ' + $remote)
Write-Host ('モード: ' + $modeText)
$go = Read-Host 'この内容でアップロードします。よろしいですか？ (y/n)'
if ($go -ne 'y') { Write-Host '中止しました。'; exit 0 }

& $winscp /ini=nul /log="$logPath" /loglevel=0 /command `
  $openCmd `
  'option batch abort' `
  'option confirm off' `
  $syncCmd `
  'exit'
$code = $LASTEXITCODE

# 平文パスワードを破棄
$plainPwd = $null; $encPwd = $null; [GC]::Collect()

if ($code -eq 0) {
  Write-Host ''
  Write-Host '✅ アップロード完了しました。' -ForegroundColor Green
  Write-Host 'ブラウザで https://(あなたのドメイン)/ を確認してください。'
} else {
  Write-Host ''
  Write-Host ('⚠ アップロードでエラー（終了コード ' + $code + '）。ログ: ' + $logPath) -ForegroundColor Red
  Write-Host 'ホスト名・ユーザー・パスワード・アップロード先フォルダを確認して再実行してください。'
}
Read-Host 'Enterで終了'
