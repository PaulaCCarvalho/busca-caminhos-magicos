import { useEffect, useState, useRef } from "react";
import { websocketService } from "../services/websocketService";

interface UseLiveResponsesProps {
  slideId: string;
  onNewResponse?: (data: any) => void;
  onStatsUpdated?: (data: any) => void;
}

export const useLiveResponses = ({
  slideId,
  onNewResponse,
  onStatsUpdated,
}: UseLiveResponsesProps) => {
  const [responseCount, setResponseCount] = useState(0);
  const [lastResponse, setLastResponse] = useState<any>(null);
  const [lastStats, setLastStats] = useState<any>(null);
  
  // ✅ Usar ref para evitar re-registros desnecessários
  const callbacksRef = useRef({ onNewResponse, onStatsUpdated });
  
  // ✅ Atualizar callbacks sem causar re-render
  useEffect(() => {
    callbacksRef.current = { onNewResponse, onStatsUpdated };
  }, [onNewResponse, onStatsUpdated]);

  useEffect(() => {
    if (!slideId) {
      console.warn("⚠️ useLiveResponses: slideId não fornecido");
      return;
    }

    console.log("🎯 useLiveResponses: Registrando listeners para slide:", slideId);

    const handleNewResponse = (data: any) => {
      console.log("📥 EVENTO new_response no useLiveResponses:", {
        participant: data.participantName,
        slideId: data.slideId,
        targetSlideId: slideId,
        matches: data.slideId === slideId
      });
      
      if (data.slideId === slideId) {
        setLastResponse(data);
        setResponseCount(prev => {
          const newCount = prev + 1;
          console.log("✅ ResponseCount incrementado:", prev, "→", newCount);
          return newCount;
        });
        callbacksRef.current.onNewResponse?.(data);
      }
    };

    const handleStatsUpdated = (data: any) => {
      console.log("📊 EVENTO stats_updated no useLiveResponses:", {
        slideId: data.slideId,
        targetSlideId: slideId,
        totalResponses: data.stats?.totalResponses,
        options: data.stats?.options,
        matches: data.slideId === slideId
      });
      
      if (data.slideId === slideId && data.stats) {
        // ✅ CORREÇÃO CRÍTICA: Forçar atualização com timestamp único
        const newStats = { 
          ...data.stats,
          options: data.stats.options ? [...data.stats.options] : [],
          _timestamp: Date.now() // ✅ Adicionar timestamp para forçar re-render
        };
        
        console.log("🔄 Atualizando lastStats para:", newStats);
        setLastStats(newStats);
        
        const newTotal = data.stats.totalResponses || 0;
        setResponseCount(newTotal);
        console.log("✅ ResponseCount sincronizado:", newTotal);
        
        callbacksRef.current.onStatsUpdated?.(data);
      } else {
        console.log("⚠️ Evento ignorado - slideId não corresponde");
      }
    };

    // ✅ Remover listeners antigos antes de adicionar novos
    websocketService.off("new_response", handleNewResponse);
    websocketService.off("stats_updated", handleStatsUpdated);
    
    // Registrar novos listeners
    websocketService.on("new_response", handleNewResponse);
    websocketService.on("stats_updated", handleStatsUpdated);

    console.log("✅ Listeners registrados para slide:", slideId);

    // Cleanup
    return () => {
      console.log("🧹 Removendo listeners para slide:", slideId);
      websocketService.off("new_response", handleNewResponse);
      websocketService.off("stats_updated", handleStatsUpdated);
    };
  }, [slideId]);

  // Log para debug do estado atual
  useEffect(() => {
    console.log("🎯 useLiveResponses - Estado atual:", {
      slideId,
      responseCount,
      hasLastResponse: !!lastResponse,
      hasLastStats: !!lastStats,
      lastStatsTotal: lastStats?.totalResponses,
      lastStatsTimestamp: lastStats?._timestamp
    });
  }, [slideId, responseCount, lastResponse, lastStats]);

  return {
    responseCount,
    lastResponse,
    lastStats,
    resetResponseCount: () => {
      console.log("🔄 Resetando responseCount");
      setResponseCount(0);
      setLastResponse(null);
      setLastStats(null);
    },
  };
};
