$port = 8000
$localPath = "c:\Users\admin\.antigravity\student-task-app"

# Create a simple HTTP Listener
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
$listener.Start()

Write-Host "--- Studeo Local Server ---" -ForegroundColor Cyan
Write-Host "Serving files from: $localPath"
Write-Host "Access your app at: http://localhost:$port" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server."

try {
    while ($listener.IsListening) {
        try {
            $context = $listener.GetContext()
            $request = $context.Request
            $response = $context.Response

            $url = $request.Url.LocalPath
            if ($url -eq "/") { $url = "/index.html" }

            $filePath = Join-Path $localPath $url

            if (Test-Path $filePath -PathType Leaf) {
                $content = [System.IO.File]::ReadAllBytes($filePath)
                
                $extension = [System.IO.Path]::GetExtension($filePath).ToLower()
                $contentType = switch ($extension) {
                    ".html" { "text/html" }
                    ".css"  { "text/css" }
                    ".js"   { "application/javascript" }
                    ".png"  { "image/png" }
                    ".jpg"  { "image/jpeg" }
                    ".jpeg" { "image/jpeg" }
                    ".svg"  { "image/svg+xml" }
                    ".json" { "application/json" }
                    default { "application/octet-stream" }
                }
                
                $response.ContentType = $contentType
                $response.ContentLength64 = $content.Length
                $response.OutputStream.Write($content, 0, $content.Length)
            } else {
                $response.StatusCode = 404
            }
            $response.Close()
        } catch {
            Write-Host "Request Error: $_" -ForegroundColor Red
        }
    }
} finally {
    $listener.Stop()
}
