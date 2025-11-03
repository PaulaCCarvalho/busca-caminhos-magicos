#!/bin/bash

# 🚀 Script de Instalação Rápida - Correções de Atualização em Tempo Real
# Desenvolvido por: Blackbox AI
# Data: 2025-11-03
# Versão: 1.0.0

set -e  # Parar em caso de erro

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_info() {
    echo -e "${BLUE}ℹ️  $1${NC}"
}

print_success() {
    echo -e "${GREEN}✅ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠️  $1${NC}"
}

print_error() {
    echo -e "${RED}❌ $1${NC}"
}

print_header() {
    echo ""
    echo "=========================================="
    echo "$1"
    echo "=========================================="
    echo ""
}

# Verificar se estamos no diretório correto
if [ ! -f "package.json" ]; then
    print_error "package.json não encontrado!"
    print_error "Execute este script na raiz do projeto."
    exit 1
fi

print_header "🚀 Instalação de Correções de Atualização em Tempo Real"

# Passo 1: Criar backup
print_info "Passo 1/5: Criando backup dos arquivos atuais..."

BACKUP_DIR="backup/$(date +%Y%m%d_%H%M%S)"
mkdir -p "$BACKUP_DIR"

if [ -f "src/hooks/useLiveResponses.ts" ]; then
    cp "src/hooks/useLiveResponses.ts" "$BACKUP_DIR/"
    print_success "Backup de useLiveResponses.ts criado"
else
    print_warning "useLiveResponses.ts não encontrado (arquivo novo?)"
fi

if [ -f "src/hooks/useMultipleChoice.ts" ]; then
    cp "src/hooks/useMultipleChoice.ts" "$BACKUP_DIR/"
    print_success "Backup de useMultipleChoice.ts criado"
else
    print_warning "useMultipleChoice.ts não encontrado (arquivo novo?)"
fi

if [ -f "src/components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx" ]; then
    cp "src/components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx" "$BACKUP_DIR/"
    print_success "Backup de MultipleChoiceQuestion.tsx criado"
else
    print_warning "MultipleChoiceQuestion.tsx não encontrado (arquivo novo?)"
fi

print_success "Backup completo em: $BACKUP_DIR"

# Passo 2: Verificar arquivos de correção
print_info "Passo 2/5: Verificando arquivos de correção..."

CORRECTIONS_DIR="/vercel/sandbox"

if [ ! -f "$CORRECTIONS_DIR/useLiveResponses.ts" ]; then
    print_error "Arquivo de correção useLiveResponses.ts não encontrado!"
    exit 1
fi

if [ ! -f "$CORRECTIONS_DIR/useMultipleChoice.ts" ]; then
    print_error "Arquivo de correção useMultipleChoice.ts não encontrado!"
    exit 1
fi

if [ ! -f "$CORRECTIONS_DIR/MultipleChoiceQuestion.tsx" ]; then
    print_error "Arquivo de correção MultipleChoiceQuestion.tsx não encontrado!"
    exit 1
fi

print_success "Todos os arquivos de correção encontrados"

# Passo 3: Copiar arquivos corrigidos
print_info "Passo 3/5: Copiando arquivos corrigidos..."

# Criar diretórios se não existirem
mkdir -p "src/hooks"
mkdir -p "src/components/questions/types/multipleChoice"

cp "$CORRECTIONS_DIR/useLiveResponses.ts" "src/hooks/"
print_success "useLiveResponses.ts copiado"

cp "$CORRECTIONS_DIR/useMultipleChoice.ts" "src/hooks/"
print_success "useMultipleChoice.ts copiado"

cp "$CORRECTIONS_DIR/MultipleChoiceQuestion.tsx" "src/components/questions/types/multipleChoice/"
print_success "MultipleChoiceQuestion.tsx copiado"

# Passo 4: Verificar instalação
print_info "Passo 4/5: Verificando instalação..."

if grep -q "_timestamp" "src/hooks/useLiveResponses.ts"; then
    print_success "useLiveResponses.ts: _timestamp encontrado ✓"
else
    print_error "useLiveResponses.ts: _timestamp NÃO encontrado ✗"
    exit 1
fi

if grep -q "lastUpdateRef" "src/hooks/useMultipleChoice.ts"; then
    print_success "useMultipleChoice.ts: lastUpdateRef encontrado ✓"
else
    print_error "useMultipleChoice.ts: lastUpdateRef NÃO encontrado ✗"
    exit 1
fi

if grep -q "lastStatsTimestamp" "src/components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx"; then
    print_success "MultipleChoiceQuestion.tsx: lastStatsTimestamp encontrado ✓"
else
    print_error "MultipleChoiceQuestion.tsx: lastStatsTimestamp NÃO encontrado ✗"
    exit 1
fi

print_success "Verificação completa - Todos os arquivos instalados corretamente!"

# Passo 5: Instruções finais
print_info "Passo 5/5: Próximos passos..."

print_header "✅ INSTALAÇÃO CONCLUÍDA COM SUCESSO!"

echo "📋 Próximos passos:"
echo ""
echo "1. Reiniciar o servidor de desenvolvimento:"
echo "   ${GREEN}npm run dev${NC}"
echo "   ou"
echo "   ${GREEN}yarn dev${NC}"
echo "   ou"
echo "   ${GREEN}pnpm dev${NC}"
echo ""
echo "2. Testar a aplicação:"
echo "   - Iniciar uma apresentação"
echo "   - Conectar um participante"
echo "   - Enviar um voto"
echo "   - Verificar se atualiza instantaneamente"
echo ""
echo "3. Validar com o checklist:"
echo "   ${BLUE}cat CHECKLIST_INSTALACAO.md${NC}"
echo ""
echo "4. Se algo der errado, restaurar backup:"
echo "   ${YELLOW}cp $BACKUP_DIR/* src/${NC}"
echo ""
echo "📊 Estatísticas:"
echo "   - Arquivos modificados: 3"
echo "   - Backup criado em: $BACKUP_DIR"
echo "   - Tempo estimado de teste: 10-15 minutos"
echo ""
echo "📚 Documentação:"
echo "   - Guia completo: README_CORRECOES.md"
echo "   - Checklist: CHECKLIST_INSTALACAO.md"
echo "   - Detalhes técnicos: CORRECOES_APLICADAS.md"
echo ""
print_success "Boa sorte! 🚀"
echo ""
