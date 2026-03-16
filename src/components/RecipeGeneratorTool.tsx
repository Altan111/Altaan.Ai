import React, { useState } from 'react';
import { ChefHat, Copy, Check, Loader2, AlertCircle, RotateCcw, Sparkles, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

export default function RecipeGeneratorTool() {
  const [ingredients, setIngredients] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [recipe, setRecipe] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!ingredients.trim()) return;
    
    setIsGenerating(true);
    setError('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are a creative and resourceful Executive Chef. 
      The user has the following ingredients in their kitchen:
      "${ingredients}"
      
      Create a delicious, step-by-step recipe using mostly or only these ingredients. 
      You can assume they have basic pantry staples (salt, pepper, cooking oil, water).
      
      Format the response in Markdown with the following structure:
      # 🍲 [Catchy Recipe Name]
      **⏱️ Prep time:** [X] mins | **🍳 Cook time:** [Y] mins | **🍽️ Servings:** [Z]
      
      ### 🛒 Ingredients Needed
      - [List the ingredients used, including any assumed pantry staples]
      
      ### 👩‍🍳 Instructions
      1. [Step 1]
      2. [Step 2]
      ...
      
      ### 💡 Chef's Tip
      [One quick tip to make the dish better or a substitution idea]
      
      Do not include conversational filler like "Here is your recipe". Just output the markdown directly.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });

      if (response.text) {
        setRecipe(response.text.trim());
      } else {
        setError('Received an empty response from the AI. Please try again.');
      }
    } catch (err) {
      console.error('Error generating recipe:', err);
      setError('An error occurred while connecting to the AI. Please try again later.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!recipe) return;
    navigator.clipboard.writeText(recipe);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setIngredients('');
    setRecipe('');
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
        <div className="p-3 bg-rose-500/20 rounded-lg">
          <ChefHat className="w-6 h-6 text-rose-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-text-strong">Fridge to Table</h3>
          <p className="text-gray-400 text-sm mt-1">Type your available ingredients and get a step-by-step recipe.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Input Area */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-300">
              What's in your fridge/pantry?
            </label>
            <span className={`text-xs ${ingredients.length > 500 ? 'text-red-400' : 'text-gray-500'}`}>
              {ingredients.length}/500
            </span>
          </div>
          <div className="relative">
            <textarea
              value={ingredients}
              maxLength={500}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="e.g., 2 eggs, some leftover rice, half an onion, soy sauce, and a tomato..."
              className="w-full h-28 bg-gray-900/50 border border-gray-700 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-rose-500 focus:border-transparent resize-none transition-all"
            />
            {ingredients && (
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
          onClick={handleGenerate}
          disabled={!ingredients.trim() || isGenerating}
          className="w-full py-4 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-500 hover:to-red-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-rose-500/25"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Cooking up a recipe...
            </>
          ) : (
            <>
              <Utensils className="w-5 h-5" />
              Generate Recipe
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
          {isGenerating ? (
            <motion.div 
              key="loading"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6"
            >
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-rose-400 animate-pulse" />
                <label className="block text-sm font-medium text-rose-400">
                  Chef AI is writing your recipe...
                </label>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 space-y-6">
                {/* Title Skeleton */}
                <div className="h-8 bg-gray-800 rounded animate-pulse w-2/3 mx-auto mb-2"></div>
                <div className="h-4 bg-gray-800 rounded animate-pulse w-1/2 mx-auto"></div>
                
                {/* Ingredients Skeleton */}
                <div className="space-y-3 pt-4">
                  <div className="h-5 bg-gray-800 rounded animate-pulse w-1/4 mb-2"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-1/3"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-2/5"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-1/3"></div>
                </div>

                {/* Instructions Skeleton */}
                <div className="space-y-3 pt-4">
                  <div className="h-5 bg-gray-800 rounded animate-pulse w-1/4 mb-2"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                </div>
              </div>
            </motion.div>
          ) : recipe && !error ? (
            <motion.div 
              key="result"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6"
            >
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-300">
                  Your Recipe
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-text-strong transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 md:p-8 text-gray-200 leading-relaxed prose prose-invert max-w-none prose-h1:text-center prose-h1:text-rose-400 prose-h1:text-2xl prose-h1:mb-2 prose-h3:text-rose-300 prose-h3:mt-8 prose-h3:mb-4 prose-li:marker:text-rose-500 prose-strong:text-gray-100">
                <ReactMarkdown>{recipe}</ReactMarkdown>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
