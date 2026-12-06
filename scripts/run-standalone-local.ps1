param(
    [Parameter(Mandatory = $true)][ValidateSet('pidgin', 'genz')][string]$Mode,
    [ValidatePattern('^[A-Za-z0-9]{3}$')][string]$Book,
    [int]$Chapter,
    [ValidateRange(1, 100000)][int]$MaxRequests = 1,
    [ValidateRange(1, 8)][int]$ChunkSize = 1,
    [switch]$RepairInvalid,
    [switch]$ContinueOnError,
    [switch]$RetryFailed,
    [switch]$PreferMixSource,
    [string]$ReviseVerses = '',
    [string]$RevisionHint = '',
    [switch]$Audit,
    [string]$Verses = '',
    [string]$ModelFile = '',
    [string]$ModelName = ''
)

$ErrorActionPreference = 'Stop'
if ($Chapter -gt 0 -and -not $Book) { throw 'A chapter requires a book code.' }
if ($ReviseVerses -and (-not $Book -or $Chapter -lt 1)) {
    throw 'Revising verses requires a book and chapter.'
}
if ($RevisionHint -and (-not $ReviseVerses -or $ReviseVerses.Contains(','))) {
    throw 'A revision hint requires exactly one revised verse.'
}
if ($Audit -and (-not $Book -or $Chapter -lt 1 -or $RepairInvalid -or $ReviseVerses -or $RevisionHint)) {
    throw 'AI audit requires one book and chapter and cannot revise draft text.'
}
if ($Verses -and -not $Audit) { throw 'Selecting audit verses requires -Audit.' }
if ($RetryFailed -and -not $ContinueOnError) { throw 'Retrying rejected verses requires -ContinueOnError.' }
if ($Audit -and ($ContinueOnError -or $RetryFailed)) { throw 'Draft retry options are unavailable during AI audit.' }
if ($Audit -and $PreferMixSource) { throw 'Mixed reader source is unavailable during AI audit.' }
$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
Set-Location $root
if (-not $ModelFile) {
    $ModelFile = if ($Audit) { '.tools/models/Qwen3-14B-Q4_K_M.gguf' }
    elseif ($Mode -eq 'pidgin') {
        '.tools/models/NaijaPidgin-Qwen3-4B-Q4_K_M.gguf'
    } else { '.tools/models/Qwen3-8B-Q4_K_M.gguf' }
}
if (-not $ModelName) {
    $ModelName = if ($Audit) { 'qwen3-14b' }
    elseif ($Mode -eq 'pidgin') { 'naija-pidgin-4b' } else { 'qwen3-8b' }
}
$server = (Resolve-Path '.tools/llama.cpp/bin/llama-server.exe').Path
$model = (Resolve-Path $ModelFile).Path
$python = (Resolve-Path '.tools/python-3.13.17/python.exe').Path
$projectPrefix = $root.TrimEnd('\') + '\'
if (-not $model.StartsWith($projectPrefix, [StringComparison]::OrdinalIgnoreCase)) {
    throw 'The model file must be inside the AdigunBible project folder.'
}

$serverArgs = @('-m', $model, '--alias', $ModelName, '--host', '127.0.0.1',
                '--port', '8080', '--threads', '12', '--ctx-size', '8192', '--n-gpu-layers', '0')
$process = Start-Process -FilePath $server -ArgumentList $serverArgs -WindowStyle Hidden -PassThru `
    -RedirectStandardOutput '.tools/llama.cpp/server.log' `
    -RedirectStandardError '.tools/llama.cpp/server-error.log'
try {
    $ready = $false
    for ($attempt = 0; $attempt -lt 120; $attempt++) {
        if ($process.HasExited) { throw 'The local model server exited during startup.' }
        try {
            $null = Invoke-WebRequest -UseBasicParsing -Uri 'http://127.0.0.1:8080/health' -TimeoutSec 2
            $ready = $true
            break
        } catch { Start-Sleep -Seconds 1 }
    }
    if (-not $ready) { throw 'The local model server did not become ready.' }
    if ($Audit) {
        $generatorArgs = @('scripts/audit-standalone-drafts.py', '--mode', $Mode,
                           '--book', $Book.ToUpperInvariant(), '--chapter', [string]$Chapter,
                           '--max-requests', [string]$MaxRequests, '--model', $ModelName)
        if ($Verses) { $generatorArgs += @('--verses', $Verses) }
    } else {
        $generatorArgs = @('scripts/standalone-versions.py', '--provider', 'local', '--mode', $Mode,
                           '--max-requests', [string]$MaxRequests, '--chunk-size', [string]$ChunkSize,
                           '--model', $ModelName)
        if ($Book) { $generatorArgs += @('--book', $Book.ToUpperInvariant()) }
        if ($Chapter -gt 0) { $generatorArgs += @('--chapter', [string]$Chapter) }
        if ($RepairInvalid) { $generatorArgs += '--repair-invalid' }
        if ($ContinueOnError) { $generatorArgs += '--continue-on-error' }
        if ($RetryFailed) { $generatorArgs += '--retry-failed' }
        if ($PreferMixSource) { $generatorArgs += '--prefer-mix-source' }
        if ($ReviseVerses) { $generatorArgs += @('--revise-verses', $ReviseVerses) }
        if ($RevisionHint) { $generatorArgs += @('--revision-hint', $RevisionHint) }
    }
    & $python @generatorArgs
    $result = $LASTEXITCODE
} finally {
    if ($process -and -not $process.HasExited) { Stop-Process -Id $process.Id }
}
exit $result
