// components/questions/types/multipleChoice/MultipleChoiceQuestion.tsx
import React, { useEffect, useRef } from "react";
import type { MultipleChoiceQuestionProps } from "../../../../../types/multipleChoice";
import { useMultipleChoice } from "../../../../../hooks/useMultipleChoice";
import { ChartRenderer } from "./chartRenderers/ChartRenderer";

export const MultipleChoiceQuestion: React.FC<MultipleChoiceQuestionProps> = ({
  slide,
  viewType,
  showPercentage,
  onVote,
}) => {
  const renderCount = useRef(0);
  renderCount.current += 1;

  const {
    surveyData,
    maxCount,
    isAnimating,
    selectedOption,
    responseCount,
    lastResponse,
    lastStats,
  } = useMultipleChoice(slide, onVote);

  // ✅ LOG para debug
  useEffect(() => {
    console.log(`🔍 MultipleChoiceQuestion - Renderização #${renderCount.current}:`, {
      slideId: slide.id,
      totalVotes: surveyData.totalVotes,
      responseCount,
      lastStatsTotal: lastStats?.totalResponses,
      lastStatsTimestamp: lastStats?._timestamp,
      options: surveyData.options.map(o => ({ text: o.text, votes: o.votes }))
    });
  }, [surveyData.totalVotes, responseCount, lastStats, lastStats?._timestamp]);

  // ✅ CORREÇÃO: Total de respostas mais recente
  const displayTotal = lastStats?.totalResponses ?? surveyData.totalVotes;
  const hasNewResponses = lastStats && lastStats.totalResponses > 0;

  return (
    <div className="w-full h-full flex flex-col">
      {/* Header com informações em tempo real */}
      <div className="flex justify-between items-center mb-6 p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${
              isAnimating ? 'bg-green-500 animate-pulse' : 'bg-blue-500'
            }`}></div>
            <span className="text-sm font-medium text-gray-700">
              {displayTotal} {displayTotal === 1 ? 'voto' : 'votos'}
            </span>
          </div>
          
          {/* Indicador de novos votos */}
          {isAnimating && hasNewResponses && (
            <div className="text-sm text-green-600 bg-green-50 px-3 py-1 rounded-full font-medium animate-pulse">
              ✨ Novo voto!
            </div>
          )}
        </div>

        {/* Último participante */}
        <div className="text-sm">
          {lastResponse ? (
            <div className="flex items-center gap-2 bg-blue-50 px-3 py-1 rounded-full">
              <span className="text-blue-600">✓</span>
              <span className="font-medium text-blue-800">{lastResponse.participantName}</span>
            </div>
          ) : (
            <span className="text-gray-500">Aguardando respostas...</span>
          )}
        </div>
      </div>

      {/* Gráfico principal */}
      <div className="flex-1 flex items-center justify-center">
        <ChartRenderer
          viewType={viewType}
          surveyData={surveyData}
          maxCount={maxCount}
          isAnimating={isAnimating}
          selectedOption={selectedOption}
          showPercentage={showPercentage}
        />
      </div>

      {/* Legenda detalhada */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-3 max-h-32 overflow-y-auto">
        {surveyData.options.map((option) => {
          const percentage = displayTotal > 0 
            ? Math.round((option.votes / displayTotal) * 100) 
            : 0;
          
          // ✅ Verificar se esta opção foi atualizada recentemente
          const lastStatsOption = lastStats?.options?.find(
            (opt: any) => opt.id === option.id
          );
          const isRecentlyUpdated = isAnimating && lastStatsOption && lastStatsOption.votes === option.votes;
          
          return (
            <div
              key={option.id}
              className={`flex items-center justify-between p-3 bg-white border rounded-lg shadow-sm transition-all duration-500 ${
                isRecentlyUpdated
                  ? 'scale-105 bg-green-50 border-green-300 shadow-md' 
                  : ''
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className="w-4 h-4 rounded flex-shrink-0"
                  style={{ backgroundColor: option.color }}
                ></div>
                <span className="font-medium text-gray-900 truncate">
                  {option.text}
                </span>
                {option.isCorrect && (
                  <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded flex-shrink-0">
                    ✓ Correta
                  </span>
                )}
              </div>
              
              <div className="text-right flex-shrink-0 ml-3">
                <div className={`font-bold text-gray-900 transition-all duration-300 ${
                  isRecentlyUpdated ? 'text-green-600 text-xl' : ''
                }`}>
                  {option.votes}
                </div>
                <div className="text-sm text-gray-500">{percentage}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default MultipleChoiceQuestion;
