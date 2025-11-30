import React, { useState, useCallback } from 'react';
import { GoogleGenAI, GenerateContentResponse, GroundingChunk } from '@google/genai';
import AnimatedBackground from './components/AnimatedBackground';
import Header from './components/Header';
import SearchInterface from './components/SearchInterface';
import ResultsDisplay from './components/ResultsDisplay';

export interface SearchResult {
  text: string;
  groundingChunks?: GroundingChunk[];
}

const App: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [searchResult, setSearchResult] = useState<SearchResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = useCallback(async (query: string, useSearch: boolean, useMaps: boolean) => {
    if (!query.trim()) return;

    setIsLoading(true);
    setSearchResult(null);
    setError(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
      const tools: any[] = [];
      if (useSearch) tools.push({ googleSearch: {} });
      if (useMaps) tools.push({ googleMaps: {} });

      let toolConfig = {};
      if (useMaps) {
        try {
          const position = await new Promise<GeolocationPosition>((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 5000 });
          });
          toolConfig = {
            retrievalConfig: {
              latLng: {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
              }
            }
          };
        } catch (geoError) {
          console.error("Geolocation error:", geoError);
          setError("Could not get your location for Maps search. Please ensure location permissions are enabled.");
          setIsLoading(false);
          return;
        }
      }

      const response: GenerateContentResponse = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are Nimbus Answers, a powerful AI search engine. Provide a direct, comprehensive, and well-structured answer to the following query: "${query}"`,
        config: { 
          tools: tools.length > 0 ? tools : undefined,
          ...(Object.keys(toolConfig).length > 0 && { toolConfig }),
        },
      });

      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      setSearchResult({ text: response.text, groundingChunks });

    } catch (err) {
      console.error("AI response error:", err);
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.';
      setError(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, []);
  
  const handleReset = () => {
    setSearchResult(null);
    setError(null);
  };

  return (
    <div className="bg-nimbus-black text-nimbus-white min-h-screen overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 sm:p-8 transition-all duration-500">
        <div className={`w-full max-w-4xl transition-all duration-500 ${searchResult || error ? '-mt-48 md:-mt-64' : 'mt-0'}`}>
          <Header />
          <SearchInterface onSearch={handleSearch} isLoading={isLoading} />
        </div>
        {isLoading && (
          <div className="mt-12 text-center">
             <div className="w-16 h-16 border-4 border-t-nimbus-navy border-gray-600 rounded-full animate-spin mx-auto"></div>
             <p className="mt-4 text-nimbus-silver">Nimbus is thinking...</p>
          </div>
        )}
        {error && <ResultsDisplay error={error} onReset={handleReset} />}
        {searchResult && <ResultsDisplay result={searchResult} onReset={handleReset} />}
      </div>
    </div>
  );
};

export default App;
