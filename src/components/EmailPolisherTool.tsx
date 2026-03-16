import React, { useState } from 'react';
import { Wand2, Copy, Check, Loader2, Mail, AlertCircle, RotateCcw, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

const tones = ['Professional', 'Casual', 'Direct', 'Apologetic', 'Persuasive'];

export default function EmailPolisherTool() {
  const [inputText, setInputText] = useState('');
  const [selectedTone, setSelectedTone] = useState('Professional');
  const [isPolishing, setIsPolishing] = useState(false);
  const [polishedText, setPolishedText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handlePolish = async () => {
    if (!inputText.trim()) return;
    
    setIsPolishing(true);
    setError('');
    
    try {
      // Initialize Gemini API
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      // The AI Prompt Logic (Step 3)
      const prompt = `You are an expert communication assistant. Rewrite the following draft message to sound ${selectedTone}. 
      Keep the core meaning intact but improve the grammar, vocabulary, and flow. 
      Do not add any conversational filler (like "Here is your polished message:"). Just return the final polished text.
      
      Draft:
      "${inputText}"`;

      // Call the API (Step 4)
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      if (response.text) {
        setPolishedText(response.text.trim());
      } else {
        setError('Received an empty response from the AI. Please try again.');
      }
    } catch (err) {
      console.error('Error polishing message:', err);
      setError('An error occurred while connecting to the AI. Please try again later.');
    } finally {
      setIsPolishing(false);
    }
  };

  const handleCopy = () => {
    if (!polishedText) return;
    navigator.clipboard.writeText(polishedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setInputText('');
    setPolishedText('');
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
        <div className="p-3 bg-blue-500/20 rounded-lg">
          <Mail className="w-6 h-6 text-blue-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-text-strong">AI Email & Message Polisher</h3>
          <p className="text-gray-400 text-sm mt-1">Turn rough drafts into perfect messages.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Input Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-300">
              Your Rough Draft
            </label>
            <span className={`text-xs ${inputText.length > 1000 ? 'text-red-400' : 'text-gray-500'}`}>
              {inputText.length}/1000
            </span>
          </div>
          <div className="relative">
            <textarea
              value={inputText}
              maxLength={1000}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g., Tell boss I am sick won't come today..."
              className="w-full h-32 bg-gray-900/50 border border-gray-700 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none transition-all"
            />
            {inputText && (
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

        {/* Tone Selector */}
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Select Tone
          </label>
          <div className="flex flex-wrap gap-2">
            {tones.map((tone) => (
              <button
                key={tone}
                onClick={() => setSelectedTone(tone)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  selectedTone === tone
                    ? 'bg-blue-600 text-text-strong shadow-lg shadow-blue-500/30'
                    : 'bg-gray-700/50 text-gray-300 hover:bg-gray-700 hover:text-text-strong border border-gray-600'
                }`}
              >
                {tone}
              </button>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={handlePolish}
          disabled={!inputText.trim() || isPolishing}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/25"
        >
          {isPolishing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Polishing your message...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Polish Message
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
          {isPolishing ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
                <label className="block text-sm font-medium text-blue-400">
                  AI is polishing your text...
                </label>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 space-y-3">
                <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
              </div>
            </motion.div>
          ) : polishedText && !error ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6"
            >
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Polished Result
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-text-strong transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 text-gray-200 leading-relaxed prose prose-invert max-w-none">
                <ReactMarkdown>{polishedText}</ReactMarkdown>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
