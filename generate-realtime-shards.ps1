$env:TESTDINO_TOKEN="trx_production_60ba3f9a6095be51967c86b94afbf9a829268a52a86f46a8df8c8c5b09c53975"
$env:TESTDINO_CI_RUN_ID="real-time-screenshot-run-" + (Get-Date -UFormat %s)

Write-Host "🔥 Launching 10 synchronized shards in parallel to trigger real-time TestDino UI..." -ForegroundColor Cyan

# We run 10 separate shards in the background simultaneously
for ($i=1; $i -le 10; $i++) {
    Write-Host "Starting Shard $i/10..." -ForegroundColor Yellow
    # Hidden execution so your terminal doesn't get flooded
    Start-Process "npx" -ArgumentList "playwright test --shard=$i/10" -WindowStyle Hidden
}

Write-Host "`n✅ ALL 10 SHARDS ARE CURRENTLY EXECUTING IN THE BACKGROUND." -ForegroundColor Green
Write-Host "⚡ Quickly open TestDino to grab your screenshots! The loading spinners will stay active for ~15 seconds!" -ForegroundColor Magenta
