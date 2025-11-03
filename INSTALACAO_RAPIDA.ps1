# 🚀 Script de Instalação Rápida - Correções de Atualização em Tempo Real
# Desenvolvido por: Blackbox AI
# Data: 2025-11-03
# Versão: 1.0.0

# Configurar para parar em caso de erro
$ErrorActionPreference = "Stop"

# Funções para output colorido
function Print-Info {
    param([string]$Message)
    Write-Host "ℹ️  $Message" -ForegroundColor Blue
}

function Print-Success {
    param([string]$Message)
    Write-Host "✅ $Message" -ForegroundColor Green
}

function Print-Warning {
    param([string]$Message)
    Write-Host "⚠️  $Message" -ForegroundColor Yellow
}

function Print-Error {
    param([string]$Message)
    Write-Host "❌ $Message" -ForegroundColor Red
}

function Print-Header {
    param([string]$Message)
    Write-Host ""
    Write-Host "==========================================" -ForegroundColor Cyan
    Write-Host $Message -ForegroundColor Cyan
    Write-Host "==========================================" -ForegroundColor Cyan
    Write-Host ""
}

# Verificar se estamos no diretório correto
if (-not (Test-Path "package.json")) {
    Print-Error "package.json não encontrado!"
    Print-Error "Execute este script na raiz do projeto."
    exit 1
}

Print-Header "🚀 Instalação de Correções de Atualização em Tempo Real"

# Passo 1: Criar backup
Print-Info "Passo 1/5: Criando backup dos arquivos atuais..."

$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
$backupDir = "backup/$timestamp"
New-Item -ItemType Directory -Force -Path $backupDir | Out-Null

if (Test-Path "src/hooks/useLiveResponses.ts") {
    Copy-Item "src/hooks/useLiveResponses.ts" "$backupDir/" -Force
    Print-Success "Backup de useLiveResponses.ts criado"
} else {
    Print-Warning "useLiveResponses.ts não encontrado (arquivo novo?)"
}

if (Test-Path "src/hooks/useMultipleChoice.ts") {
    Copy-Item "src/hooks/useMultipleChoice.ts" "$backupDir/" -Force
    Print-Success "Backup de useMultipleChoice.ts criado"
} else {
    Print-Warning "useMultipleChoice.ts não encontrado (arquivo novo?)"
}

if (Test-Path "src/components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx") {
    Copy-Item "src/components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx" "$backupDir/" -Force
    Print-Success "Backup de MultipleChoiceQuestion.tsx criado"
} else {
    Print-Warning "MultipleChoiceQuestion.tsx não encontrado (arquivo novo?)"
}

Print-Success "Backup completo em: $backupDir"

# Passo 2: Verificar arquivos de correção
Print-Info "Passo 2/5: Verificando arquivos de correção..."

$correctionsDir = "/vercel/sandbox"

if (-not (Test-Path "$correctionsDir/useLiveResponses.ts")) {
    Print-Error "Arquivo de correção useLiveResponses.ts não encontrado!"
    exit 1
}

if (-not (Test-Path "$correctionsDir/useMultipleChoice.ts")) {
    Print-Error "Arquivo de correção useMultipleChoice.ts não encontrado!"
    exit 1
}

if (-not (Test-Path "$correctionsDir/MultipleChoiceQuestion.tsx")) {
    Print-Error "Arquivo de correção MultipleChoiceQuestion.tsx não encontrado!"
    exit 1
}

Print-Success "Todos os arquivos de correção encontrados"

# Passo 3: Copiar arquivos corrigidos
Print-Info "Passo 3/5: Copiando arquivos corrigidos..."

# Criar diretórios se não existirem
New-Item -ItemType Directory -Force -Path "src/hooks" | Out-Null
New-Item -ItemType Directory -Force -Path "src/components/questions/types/multipleChoice" | Out-Null

Copy-Item "$correctionsDir/useLiveResponses.ts" "src/hooks/" -Force
Print-Success "useLiveResponses.ts copiado"

Copy-Item "$correctionsDir/useMultipleChoice.ts" "src/hooks/" -Force
Print-Success "useMultipleChoice.ts copiado"

Copy-Item "$correctionsDir/MultipleChoiceQuestion.tsx" "src/components/questions/types/multipleChoice/" -Force
Print-Success "MultipleChoiceQuestion.tsx copiado"

# Passo 4: Verificar instalação
Print-Info "Passo 4/5: Verificando instalação..."

$content1 = Get-Content "src/hooks/useLiveResponses.ts" -Raw
if ($content1 -match "_timestamp") {
    Print-Success "useLiveResponses.ts: _timestamp encontrado ✓"
} else {
    Print-Error "useLiveResponses.ts: _timestamp NÃO encontrado ✗"
    exit 1
}

$content2 = Get-Content "src/hooks/useMultipleChoice.ts" -Raw
if ($content2 -match "lastUpdateRef") {
    Print-Success "useMultipleChoice.ts: lastUpdateRef encontrado ✓"
} else {
    Print-Error "useMultipleChoice.ts: lastUpdateRef NÃO encontrado ✗"
    exit 1
}

$content3 = Get-Content "src/components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx" -Raw
if ($content3 -match "lastStatsTimestamp") {
    Print-Success "MultipleChoiceQuestion.tsx: lastStatsTimestamp encontrado ✓"
} else {
    Print-Error "MultipleChoiceQuestion.tsx: lastStatsTimestamp NÃO encontrado ✗"
    exit 1
}

Print-Success "Verificação completa - Todos os arquivos instalados corretamente!"

# Passo 5: Instruções finais
Print-Info "Passo 5/5: Próximos passos..."

Print-Header "✅ INSTALAÇÃO CONCLUÍDA COM SUCESSO!"

Write-Host "📋 Próximos passos:" -ForegroundColor White
Write-Host ""
Write-Host "1. Reiniciar o servidor de desenvolvimento:" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor Green
Write-Host "   ou" -ForegroundColor White
Write-Host "   yarn dev" -ForegroundColor Green
Write-Host "   ou" -ForegroundColor White
Write-Host "   pnpm dev" -ForegroundColor Green
Write-Host ""
Write-Host "2. Testar a aplicação:" -ForegroundColor White
Write-Host "   - Iniciar uma apresentação" -ForegroundColor White
Write-Host "   - Conectar um participante" -ForegroundColor White
Write-Host "   - Enviar um voto" -ForegroundColor White
Write-Host "   - Verificar se atualiza instantaneamente" -ForegroundColor White
Write-Host ""
Write-Host "3. Validar com o checklist:" -ForegroundColor White
Write-Host "   Get-Content CHECKLIST_INSTALACAO.md" -ForegroundColor Blue
Write-Host ""
Write-Host "4. Se algo der errado, restaurar backup:" -ForegroundColor White
Write-Host "   Copy-Item $backupDir/* src/ -Force -Recurse" -ForegroundColor Yellow
Write-Host ""
Write-Host "📊 Estatísticas:" -ForegroundColor White
Write-Host "   - Arquivos modificados: 3" -ForegroundColor White
Write-Host "   - Backup criado em: $backupDir" -ForegroundColor White
Write-Host "   - Tempo estimado de teste: 10-15 minutos" -ForegroundColor White
Write-Host ""
Write-Host "📚 Documentação:" -ForegroundColor White
Write-Host "   - Guia completo: README_CORRECOES.md" -ForegroundColor White
Write-Host "   - Checklist: CHECKLIST_INSTALACAO.md" -ForegroundColor White
Write-Host "   - Detalhes técnicos: CORRECOES_APLICADAS.md" -ForegroundColor White
Write-Host ""
Print-Success "Boa sorte! 🚀"
Write-Host ""
