$ErrorActionPreference = 'Stop'
$root = (Resolve-Path -LiteralPath $PSScriptRoot).Path
$rootPrefix = $root.TrimEnd([IO.Path]::DirectorySeparatorChar) + [IO.Path]::DirectorySeparatorChar
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add('http://127.0.0.1:8000/')

try {
    $listener.Start()
    Write-Host 'Continum esta no ar em http://127.0.0.1:8000/' -ForegroundColor Green
    Write-Host 'Mantenha esta janela aberta. Para encerrar, pressione Ctrl+C.' -ForegroundColor Yellow
    Start-Process 'http://127.0.0.1:8000/'

    while ($listener.IsListening) {
        $context = $listener.GetContext()
        try {
            $relative = [Uri]::UnescapeDataString($context.Request.Url.AbsolutePath.TrimStart('/'))
            if ([string]::IsNullOrWhiteSpace($relative)) { $relative = 'index.html' }
            $candidate = [IO.Path]::GetFullPath((Join-Path $root $relative))

            if (-not $candidate.StartsWith($rootPrefix, [StringComparison]::OrdinalIgnoreCase)) {
                $context.Response.StatusCode = 403
                $bytes = [Text.Encoding]::UTF8.GetBytes('Acesso negado')
                $context.Response.ContentType = 'text/plain; charset=utf-8'
            } else {
                if (Test-Path -LiteralPath $candidate -PathType Container) {
                    $candidate = Join-Path $candidate 'index.html'
                }
                if (-not (Test-Path -LiteralPath $candidate -PathType Leaf)) {
                    $context.Response.StatusCode = 404
                    $bytes = [Text.Encoding]::UTF8.GetBytes('Arquivo nao encontrado')
                    $context.Response.ContentType = 'text/plain; charset=utf-8'
                } else {
                    $types = @{
                        '.html'='text/html; charset=utf-8'; '.htm'='text/html; charset=utf-8'
                        '.css'='text/css; charset=utf-8'; '.js'='application/javascript; charset=utf-8'
                        '.json'='application/json; charset=utf-8'; '.pdf'='application/pdf'
                        '.png'='image/png'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg'
                        '.svg'='image/svg+xml'; '.webp'='image/webp'; '.woff'='font/woff'
                        '.woff2'='font/woff2'; '.ico'='image/x-icon'
                    }
                    $extension = [IO.Path]::GetExtension($candidate).ToLowerInvariant()
                    $context.Response.StatusCode = 200
                    $context.Response.ContentType = $types[$extension]
                    if (-not $context.Response.ContentType) { $context.Response.ContentType = 'application/octet-stream' }
                    $bytes = [IO.File]::ReadAllBytes($candidate)
                }
            }
            $context.Response.ContentLength64 = $bytes.LongLength
            $context.Response.OutputStream.Write($bytes, 0, $bytes.Length)
        } catch {
            $context.Response.StatusCode = 500
            $message = [Text.Encoding]::UTF8.GetBytes('Erro interno ao abrir este arquivo.')
            $context.Response.ContentType = 'text/plain; charset=utf-8'
            $context.Response.ContentLength64 = $message.LongLength
            $context.Response.OutputStream.Write($message, 0, $message.Length)
        } finally {
            $context.Response.Close()
        }
    }
} finally {
    if ($listener.IsListening) { $listener.Stop() }
    $listener.Close()
}
