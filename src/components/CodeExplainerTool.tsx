import React, { useState } from 'react';
import { Code2, Copy, Check, Loader2, AlertCircle, RotateCcw, Sparkles, Terminal } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

const actions = ['Explain Code', 'Find Bugs', 'Time Complexity', 'Suggest Improvements'];

export default function CodeExplainerTool() {
  const [inputCode, setInputCode] = useState('');
  const [selectedAction, setSelectedAction] = useState('Explain Code');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resultText, setResultText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleAnalyze = async () => {
    if (!inputCode.trim()) return;
    
    setIsAnalyzing(true);
    setError('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are an expert Senior Software Engineer. The user wants you to perform the following action on their code: "${selectedAction}".
      
      Here is the code:
      \`\`\`
      ${inputCode}
      \`\`\`
      
      Provide a clear, concise, and highly accurate response. Use Markdown for formatting. If providing code, wrap it in appropriate markdown code blocks. Do not include conversational filler like "Here is the explanation". Just provide the direct answer.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      if (response.text) {
        setResultText(response.text.trim());
      } else {
        setError('Received an empty response from the AI. Please try again.');
      }
    } catch (err) {
      console.error('Error analyzing code:', err);
      setError('An error occurred while connecting to the AI. Please try again later.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopy = () => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputCode('');
    setResultText('');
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
        <div className="p-3 bg-emerald-500/20 rounded-lg">
          <Terminal className="w-6 h-6 text-emerald-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-text-strong">AI Code Assistant</h3>
          <p className="text-gray-400 text-sm mt-1">Explain, debug, and optimize your code instantly.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Input Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-300">
              Paste Your Code
            </label>
            <span className={`text-xs ${inputCode.length > 2000 ? 'text-red-400' : 'text-gray-500'}`}>
              {inputCode.length}/2000
            </span>
          </div>
          <div className="relative">
            <textarea
              value={inputCode}
              maxLength={2000}
              onChange={(e) => setInputCode(e.target.value)}
              placeholder="function calculateSum(a, b) {\n  return a + b;\n}"
              className="w-full h-40 bg-[#0d1117] border border-gray-700 rounded-xl p-4 text-emerald-400 font-mono text-sm placeholder-gray-600 focus:ring-2 focus:ring-emerald-500 focus:border-transparent resize-none transition-all"
              spellCheck="false"
            />
            {inputCode && (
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

        {/* Action Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            What should the AI do?
          </label>
          <div className="flex flex-wrap gap-2">
            {actions.map((action) => (
              <button
                key={action}
                onClick={() => setSelectedAction(action)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedAction === action
                    ? 'bg-emerald-600 text-text-strong shadow-lg shadow-emerald-500/30'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700 hover:text-text-strong border border-gray-600'
                }`}
              >
                {action}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handleAnalyze}
          disabled={!inputCode.trim() || isAnalyzing}
          className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/25"
        >
          {isAnalyzing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Analyzing code...
            </>
          ) : (
            <>
              <Code2 className="w-5 h-5" />
              {selectedAction}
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
          {isAnalyzing ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                <label className="block text-sm font-medium text-emerald-400">
                  AI is processing your code...
                </label>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 space-y-3">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                <div className="h-20 bg-gray-800/50 rounded animate-pulse w-full mt-4"></div>
              </div>
            </motion.div>
          ) : resultText && !error ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6"
            >
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Analysis Result
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-text-strong transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 text-gray-200 leading-relaxed prose prose-invert max-w-none prose-pre:bg-[#0d1117] prose-pre:border prose-pre:border-gray-700">
                <ReactMarkdown>{resultText}</ReactMarkdown>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
