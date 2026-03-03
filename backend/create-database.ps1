# QuestWell Database Creation Script
# Run this script to create the questwell database

Write-Host "QuestWell Database Setup" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Find PostgreSQL installation
$pgPath = "C:\Program Files\PostgreSQL\16\bin\psql.exe"

if (-not (Test-Path $pgPath)) {
    # Try to find psql in common locations
    $possiblePaths = @(
        "C:\Program Files\PostgreSQL\15\bin\psql.exe",
        "C:\Program Files\PostgreSQL\14\bin\psql.exe",
        "C:\Program Files\PostgreSQL\13\bin\psql.exe",
        "C:\Program Files (x86)\PostgreSQL\16\bin\psql.exe"
    )
    
    foreach ($path in $possiblePaths) {
        if (Test-Path $path) {
            $pgPath = $path
            break
        }
    }
}

if (Test-Path $pgPath) {
    Write-Host "Found PostgreSQL at: $pgPath" -ForegroundColor Green
    Write-Host ""
    
    Write-Host "Creating 'questwell' database..." -ForegroundColor Yellow
    Write-Host "You will be prompted for the PostgreSQL password." -ForegroundColor Yellow
    Write-Host ""
    
    # Create database
    & $pgPath -U postgres -c "CREATE DATABASE questwell;"
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "Database 'questwell' created successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Cyan
        Write-Host "1. Update .env file with your PostgreSQL password" -ForegroundColor White
        Write-Host "2. Run: npm run prisma:migrate" -ForegroundColor White
        Write-Host "3. Run: npm run prisma:seed (optional)" -ForegroundColor White
        Write-Host ""
    } else {
        Write-Host ""
        Write-Host "Database might already exist or there was an error." -ForegroundColor Yellow
        Write-Host "If database exists, you can skip this step and proceed with migration." -ForegroundColor Yellow
        Write-Host ""
    }
} else {
    Write-Host "PostgreSQL psql.exe not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Manual Setup Required:" -ForegroundColor Yellow
    Write-Host "1. Open pgAdmin 4 (installed with PostgreSQL)" -ForegroundColor White
    Write-Host "2. Right-click on 'Databases' -> Create -> Database" -ForegroundColor White
    Write-Host "3. Name it: questwell" -ForegroundColor White
    Write-Host "4. Click 'Save'" -ForegroundColor White
    Write-Host ""
    Write-Host "OR use SQL Shell (psql):" -ForegroundColor Yellow
    Write-Host "1. Open 'SQL Shell (psql)' from Start Menu" -ForegroundColor White
    Write-Host "2. Press Enter for defaults, enter password" -ForegroundColor White
    Write-Host "3. Run: CREATE DATABASE questwell;" -ForegroundColor White
    Write-Host ""
}

Write-Host "================================" -ForegroundColor Cyan
