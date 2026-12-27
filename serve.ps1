# Локальний сервер для сайту. Слухає лише цей комп'ютер.
param([int]$Port = 8016, [switch]$NoBrowser)

$root = [IO.Path]::GetFullPath($PSScriptRoot).TrimEnd('\') + '\'
$types = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'
  '.json' = 'application/json; charset=utf-8'; '.webmanifest' = 'application/manifest+json; charset=utf-8'
  '.png' = 'image/png'; '.svg' = 'image/svg+xml'
}
$listener = New-Object Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
try { $listener.Start() } catch {
  Write-Host "Port $Port is busy. The site may already be running: http://localhost:$Port/"
  if (-not $NoBrowser) { Start-Process "http://localhost:$Port/" }
  exit 1
}
Write-Host "http://localhost:$Port/  (Ctrl+C - stop)"
if (-not $NoBrowser) { Start-Process "http://localhost:$Port/" }

try {
  while ($listener.IsListening) {
    $ctx = $listener.GetContext()
    $res = $ctx.Response
    try {
      $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath).TrimStart('/')
      if ($rel -eq '' -or $rel.EndsWith('/')) { $rel += 'index.html' }
      $path = [IO.Path]::GetFullPath([IO.Path]::Combine($root, $rel))
      $ext = [IO.Path]::GetExtension($path).ToLower()
      if ($path.StartsWith($root) -and $types.ContainsKey($ext) -and [IO.File]::Exists($path)) {
        $bytes = [IO.File]::ReadAllBytes($path)
        $res.ContentType = $types[$ext]
        $res.Headers.Add('Cache-Control', 'no-cache')
      } else {
        $res.StatusCode = 404
        $res.ContentType = 'text/plain; charset=utf-8'
        $bytes = [Text.Encoding]::UTF8.GetBytes('404')
      }
      $res.ContentLength64 = $bytes.Length
      if ($ctx.Request.HttpMethod -ne 'HEAD') { $res.OutputStream.Write($bytes, 0, $bytes.Length) }
    } catch { } finally { try { $res.Close() } catch { } }
  }
} finally { $listener.Stop() }
