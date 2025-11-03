/**
 * Script de Teste para Validar Atualizações em Tempo Real
 * 
 * Este script simula eventos WebSocket para testar se as correções
 * estão funcionando corretamente.
 */

// Simulação de dados de teste
const testData = {
  slideId: "a7f36e5a-e440-4078-9e76-4b288f7c0cf4",
  participants: ["Paula", "Kaio", "Maria", "João"],
  options: [
    { id: "opt1", text: "Java", votes: 0 },
    { id: "opt2", text: "JavaScript", votes: 0 },
    { id: "opt3", text: "Python", votes: 0 },
    { id: "opt4", text: "C++", votes: 0 }
  ]
};

// Função para simular evento new_response
function simulateNewResponse(participantName, optionId) {
  const event = {
    type: "new_response",
    slideId: testData.slideId,
    participantName: participantName,
    response: {
      optionId: optionId,
      timestamp: new Date().toISOString()
    }
  };
  
  console.log("📤 Simulando new_response:", event);
  return event;
}

// Função para simular evento stats_updated
function simulateStatsUpdated(votes) {
  const event = {
    type: "stats_updated",
    slideId: testData.slideId,
    stats: {
      totalResponses: votes.reduce((sum, v) => sum + v, 0),
      options: testData.options.map((opt, idx) => ({
        id: opt.id,
        text: opt.text,
        votes: votes[idx]
      })),
      _timestamp: Date.now() // ✅ Timestamp único
    }
  };
  
  console.log("📤 Simulando stats_updated:", event);
  return event;
}

// Cenário de teste 1: Votos sequenciais
function testSequentialVotes() {
  console.log("\n🧪 TESTE 1: Votos Sequenciais\n");
  
  let votes = [0, 0, 0, 0];
  
  // Paula vota em Java
  setTimeout(() => {
    console.log("\n--- Voto 1: Paula ---");
    simulateNewResponse("Paula", "opt1");
    votes[0]++;
    setTimeout(() => simulateStatsUpdated(votes), 100);
  }, 1000);
  
  // Kaio vota em JavaScript
  setTimeout(() => {
    console.log("\n--- Voto 2: Kaio ---");
    simulateNewResponse("Kaio", "opt2");
    votes[1]++;
    setTimeout(() => simulateStatsUpdated(votes), 100);
  }, 2000);
  
  // Maria vota em Java
  setTimeout(() => {
    console.log("\n--- Voto 3: Maria ---");
    simulateNewResponse("Maria", "opt1");
    votes[0]++;
    setTimeout(() => simulateStatsUpdated(votes), 100);
  }, 3000);
  
  // João vota em Python
  setTimeout(() => {
    console.log("\n--- Voto 4: João ---");
    simulateNewResponse("João", "opt3");
    votes[2]++;
    setTimeout(() => simulateStatsUpdated(votes), 100);
  }, 4000);
}

// Cenário de teste 2: Múltiplos votos simultâneos
function testSimultaneousVotes() {
  console.log("\n🧪 TESTE 2: Votos Simultâneos\n");
  
  setTimeout(() => {
    console.log("\n--- 3 votos ao mesmo tempo ---");
    simulateNewResponse("Paula", "opt1");
    simulateNewResponse("Kaio", "opt1");
    simulateNewResponse("Maria", "opt2");
    
    setTimeout(() => {
      simulateStatsUpdated([2, 1, 0, 0]);
    }, 100);
  }, 5500);
}

// Cenário de teste 3: Mudança de slide
function testSlideChange() {
  console.log("\n🧪 TESTE 3: Mudança de Slide\n");
  
  setTimeout(() => {
    console.log("\n--- Mudando para novo slide ---");
    const newSlideId = "new-slide-123";
    console.log("📤 Simulando slide_changed:", { slideId: newSlideId });
    
    // Resetar votos
    setTimeout(() => {
      console.log("\n--- Votos no novo slide ---");
      simulateNewResponse("Paula", "opt1");
      setTimeout(() => {
        simulateStatsUpdated([1, 0, 0, 0]);
      }, 100);
    }, 500);
  }, 7000);
}

// Validações esperadas
function printExpectedResults() {
  console.log("\n" + "=".repeat(60));
  console.log("📋 RESULTADOS ESPERADOS");
  console.log("=".repeat(60));
  console.log(`
✅ O que DEVE acontecer:

1. TESTE 1 - Votos Sequenciais:
   - Após voto 1: Java = 1, outros = 0
   - Após voto 2: Java = 1, JavaScript = 1, outros = 0
   - Após voto 3: Java = 2, JavaScript = 1, outros = 0
   - Após voto 4: Java = 2, JavaScript = 1, Python = 1, C++ = 0

2. TESTE 2 - Votos Simultâneos:
   - Java = 4 (2 do teste 1 + 2 novos)
   - JavaScript = 2 (1 do teste 1 + 1 novo)
   - Python = 1, C++ = 0

3. TESTE 3 - Mudança de Slide:
   - Votos resetam para 0
   - Novo voto: Java = 1, outros = 0

📊 Logs que você DEVE ver no console do navegador:

✅ "📊 EVENTO stats_updated no useLiveResponses"
✅ "🔄 Atualizando lastStats para: { _timestamp: ... }"
✅ "✅ ResponseCount sincronizado: X"
✅ "🔄 Atualizando votos com lastStats"
✅ "   ✅ Opção 'Java': X → Y"
✅ "🔍 MultipleChoiceQuestion - Renderização #N"

❌ O que NÃO deve acontecer:

❌ "⚠️ Evento ignorado - slideId não corresponde" (exceto no teste 3)
❌ "⏭️ Atualização já processada, ignorando" (exceto duplicatas)
❌ Votos não atualizando na UI
❌ Gráficos não crescendo
❌ Animações não aparecendo

🎨 Efeitos Visuais Esperados:

✨ Indicador verde "✨ Novo voto!" aparece
✨ Barra da opção votada cresce suavemente
✨ Número de votos aumenta com animação
✨ Opção votada pisca em verde
✨ Nome do participante aparece no header
✨ Contador total atualiza imediatamente
  `);
  console.log("=".repeat(60) + "\n");
}

// Executar testes
console.log("\n" + "=".repeat(60));
console.log("🚀 INICIANDO TESTES DE ATUALIZAÇÃO EM TEMPO REAL");
console.log("=".repeat(60));

printExpectedResults();

console.log("\n⏱️  Iniciando testes em 2 segundos...\n");

setTimeout(() => {
  testSequentialVotes();
  testSimultaneousVotes();
  testSlideChange();
  
  setTimeout(() => {
    console.log("\n" + "=".repeat(60));
    console.log("✅ TESTES CONCLUÍDOS");
    console.log("=".repeat(60));
    console.log("\nVerifique se os resultados correspondem ao esperado.");
    console.log("Se houver discrepâncias, revise os logs acima.\n");
  }, 9000);
}, 2000);

// Exportar para uso em testes automatizados
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    simulateNewResponse,
    simulateStatsUpdated,
    testSequentialVotes,
    testSimultaneousVotes,
    testSlideChange
  };
}
