$ErrorActionPreference = "Continue"

Write-Host "=== Cleaning up old reports ===" -ForegroundColor Cyan
Remove-Item -Path ".\blob-report" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path ".\playwright-report" -Recurse -Force -ErrorAction SilentlyContinue

Write-Host "`n=== Running Shard 1/2 ===" -ForegroundColor Yellow
npx playwright test --shard=1/2

Write-Host "`n=== Running Shard 2/2 ===" -ForegroundColor Yellow
npx playwright test --shard=2/2

Write-Host "`n=== Merging Sharded Blobs ===" -ForegroundColor Cyan
npx playwright merge-reports --reporter html --reporter json ./blob-report

Write-Host "`n=== Uploading Unified Result to TestDino ===" -ForegroundColor Green
npx tdpw upload ./playwright-report --token="trx_production_60ba3f9a6095be51967c86b94afbf9a829268a52a86f46a8df8c8c5b09c53975"

Write-Host "`n=== ALL SHARDS COMPLETE ===" -ForegroundColor Green
