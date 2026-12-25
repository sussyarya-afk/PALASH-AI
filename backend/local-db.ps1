param(
    [ValidateSet("start", "stop", "status")]
    [string]$Action = "status",
    [string]$ClusterRoot = "C:\workspace\palash-local-pg",
    [string]$PgBin = "C:\Program Files\PostgreSQL\18\bin"
)
$ErrorActionPreference = "Stop"
$control = Join-Path $PgBin "pg_ctl.exe"
$data = Join-Path $ClusterRoot "data"
if (!(Test-Path -LiteralPath (Join-Path $data "PG_VERSION"))) {
    throw "No initialized Palash development cluster at $data."
}
if ($Action -eq "start") {
    & $control -D $data -w -l (Join-Path $ClusterRoot "postgres.log") start
} else {
    & $control -D $data -w $Action
}
exit $LASTEXITCODE
