import { useState, useEffect, useRef } from "react";
import type { MultipleChoiceQuestionProps } from "../types/multipleChoice";
import type { ChartOption, SurveyData } from "../types/charts";
import { COLOR_OPTIONS } from "../types/textBox";
import { useLiveResponses } from "./useLiveResponses";

export const useMultipleChoice = (
  slide: MultipleChoiceQuestionProps["slide"],
  onVote?: (optionId: string) => void
) => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(slide);
  
  // ✅ Ref para rastrear última atualização
  const lastUpdateRef = useRef<number>(0);

  // ✅ Hook deve estar sempre na mesma ordem e ANTES de qualquer useEffect
  const { lastStats, responseCount, lastResponse } = useLiveResponses({
    slideId: slide.id,
    onStatsUpdated: (data) => {
      console.log("📊 Estatísticas atualizadas no useMultipleChoice:", {
        totalResponses: data.stats?.totalResponses,
        options: data.stats?.options
      });
    },
  });

  // ✅ Sincronizar com slide inicial quando mudar
  useEffect(() => {
    console.log("🔄 Slide ID mudou, resetando estado:", slide.id);
    setCurrentSlide(slide);
    lastUpdateRef.current = 0;
  }, [slide.id]);

  // ✅ CORREÇÃO CRÍTICA: Atualizar votos quando lastStats mudar
  useEffect(() => {
    if (!lastStats?.options) {
      console.log("⏭️ lastStats ou options não disponíveis ainda");
      return;
    }

    // ✅ Verificar se é uma atualização nova usando timestamp
    const currentTimestamp = lastStats._timestamp || 0;
    if (currentTimestamp <= lastUpdateRef.current) {
      console.log("⏭️ Atualização já processada, ignorando");
      return;
    }
    
    lastUpdateRef.current = currentTimestamp;

    console.log("🔄 Atualizando votos com lastStats:", {
      totalResponses: lastStats.totalResponses,
      options: lastStats.options,
      timestamp: currentTimestamp
    });
    
    setCurrentSlide(prev => {
      const newOptions = prev.options.map(option => {
        const updatedOption = lastStats.options.find(
          (opt: any) => opt.id === option.id
        );
        
        if (updatedOption) {
          const oldVotes = option.votes || 0;
          const newVotes = updatedOption.votes || 0;
          
          if (oldVotes !== newVotes) {
            console.log(`   ✅ Opção "${option.text}": ${oldVotes} → ${newVotes}`);
          }
          
          return { 
            ...option, 
            votes: newVotes
          };
        }
        
        return option;
      });

      // ✅ Criar novo objeto para forçar re-render
      return {
        ...prev,
        options: newOptions,
        _lastUpdate: currentTimestamp // ✅ Adicionar timestamp
      };
    });

    // Animação visual
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 800);
    return () => clearTimeout(timer);
  }, [lastStats, lastStats?._timestamp]); // ✅ Dependência no timestamp

  // ✅ Calcular surveyData dinamicamente baseado em currentSlide
  const surveyData: SurveyData = {
    question: currentSlide.question,
    options: currentSlide.options.map(
      (option, index): ChartOption => ({
        id: option.id,
        text: option.text,
        votes: option.votes || 0,
        color: option.color || COLOR_OPTIONS[index % COLOR_OPTIONS.length],
        isCorrect: option.isCorrect || false,
      })
    ),
    totalVotes: currentSlide.options.reduce(
      (sum, option) => sum + (option.votes || 0),
      0
    ),
  };

  const maxCount = Math.max(
    ...surveyData.options.map((option) => option.votes),
    1
  );

  const handleVote = (optionId: string) => {
    setSelectedOption(optionId);
    setIsAnimating(true);
    onVote?.(optionId);

    setTimeout(() => {
      setIsAnimating(false);
      setSelectedOption(null);
    }, 1500);
  };

  const handleSimulateVotes = () => {
    if (currentSlide.options.length === 0) return;

    const numberOfVotes = Math.floor(Math.random() * 10) + 5;

    for (let i = 0; i < numberOfVotes; i++) {
      setTimeout(() => {
        const randomOptionId =
          currentSlide.options[Math.floor(Math.random() * currentSlide.options.length)].id;
        handleVote(randomOptionId);
      }, i * 200);
    }
  };

  return {
    surveyData,
    maxCount,
    isAnimating,
    selectedOption,
    handleVote,
    handleSimulateVotes,
    responseCount,
    lastResponse,
    lastStats,
  };
};
