import React, { useState } from 'react';
import { Brain, Copy, Check, Loader2, AlertCircle, RotateCcw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

export default function ExplainLikeIm5Tool() {
  const [topic, setTopic] = useState('');
  const [isExplaining, setIsExplaining] = useState(false);
  const [explanation, setExplanation] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleExplain = async () => {
    if (!topic.trim()) return;
    
    setIsExplaining(true);
    setError('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are an expert teacher who excels at explaining complex concepts to beginners. 
      The user wants to understand the following topic: "${topic}". 
      
      Explain it as if they are 5 years old (ELI5). 
      Rules:
      1. Use very simple language and short sentences.
      2. Avoid technical jargon completely.
      3. Provide at least one highly relatable real-life example or analogy.
      4. Format the response in Markdown (use bolding for emphasis, bullet points if helpful).
      5. Do not include conversational filler like "Here is your explanation". Just provide the explanation directly.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      if (response.text) {
        setExplanation(response.text.trim());
      } else {
        setError('Received an empty response from the AI. Please try again.');
      }
    } catch (err) {
      console.error('Error explaining concept:', err);
      setError('An error occurred while connecting to the AI. Please try again later.');
    } finally {
      setIsExplaining(false);
    }
  };

  const handleCopy = () => {
    if (!explanation) return;
    navigator.clipboard.writeText(explanation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setTopic('');
    setExplanation('');
    setError('');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 md:p-8 shadow-xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-purple-500/20 rounded-lg">
          <Brain className="w-6 h-6 text-purple-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-text-strong">Explain Like I'm 5</h3>
          <p className="text-gray-400 text-sm mt-1">Paste any complex topic and get a simple explanation with real-life examples.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Input Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-300">
              Complex Topic or Question
            </label>
            <span className={`text-xs ${topic.length > 500 ? 'text-red-400' : 'text-gray-500'}`}>
              {topic.length}/500
            </span>
          </div>
          <div className="relative">
            <textarea
              value={topic}
              maxLength={500}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g., Quantum Computing, Black Holes, or How the Stock Market works..."
              className="w-full h-24 bg-gray-900/50 border border-gray-700 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none transition-all"
            />
            {topic && (
              <button
                onClick={handleClear}
                className="absolute bottom-3 right-3 p-1.5 bg-gray-800 hover:bg-gray-700 text-gray-400 hover:text-text-strong rounded-lg transition-colors"
                title="Clear input"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleExplain}
          disabled={!topic.trim() || isExplaining}
          className="w-full py-4 bg-gradient-to-r from-purple-600 to-fuchsia-600 hover:from-purple-500 hover:to-fuchsia-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/25"
        >
          {isExplaining ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Simplifying concept...
            </>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              Simplify Concept
            </>
          )}
        </button>

        {/* Error Area */}
        {error && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="flex items-center gap-2 text-red-400 bg-red-400/10 border border-red-400/20 p-4 rounded-xl text-sm"
          >
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
            <p>{error}</p>
          </motion.div>
        )}

        {/* Output Area & Loading Skeleton */}
        <AnimatePresence mode="wait">
          {isExplaining ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-purple-400 animate-pulse" />
                <label className="block text-sm font-medium text-purple-400">
                  AI is breaking it down...
                </label>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 space-y-3">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-2/3 mt-4"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-4/5"></div>
              </div>
            </motion.div>
          ) : explanation && !error ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6"
            >
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Simple Explanation
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-text-strong transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 text-gray-200 leading-relaxed prose prose-invert max-w-none prose-p:mb-4 last:prose-p:mb-0 prose-strong:text-purple-300">
                <ReactMarkdown>{explanation}</ReactMarkdown>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
