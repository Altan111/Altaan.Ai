import React, { useState } from 'react';
import { Briefcase, Copy, Check, Loader2, AlertCircle, RotateCcw, Sparkles, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoogleGenAI } from '@google/genai';
import ReactMarkdown from 'react-markdown';

export default function ResumeTailorerTool() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultText, setResultText] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      setError('Please provide both your resume and the job description.');
      return;
    }
    
    setIsGenerating(true);
    setError('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      
      const prompt = `You are an expert Career Coach and Executive Resume Writer. 
      The user is applying for a specific job and needs to tailor their application.
      
      Here is the Job Description:
      """
      ${jobDescription}
      """
      
      Here is their current Resume/Experience:
      """
      ${resumeText}
      """
      
      Please provide the following formatted in Markdown:
      
      ### 🎯 Tailored Resume Bullet Points
      Rewrite their resume experience into 5-7 high-impact bullet points that specifically target the keywords and requirements in the job description. Use strong action verbs and quantify achievements if possible.
      
      ### ✉️ Tailored Cover Letter
      Write a professional, compelling cover letter that connects their past experience directly to the needs outlined in the job description. Keep it concise, confident, and ready to send.
      
      Do not include conversational filler like "Here is your tailored application". Just output the markdown sections directly.`;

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
      console.error('Error tailoring resume:', err);
      setError('An error occurred while connecting to the AI. Please try again later.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    if (!resultText) return;
    navigator.clipboard.writeText(resultText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleClear = () => {
    setResumeText('');
    setJobDescription('');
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
        <div className="p-3 bg-amber-500/20 rounded-lg">
          <Briefcase className="w-6 h-6 text-amber-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-text-strong">AI Resume & Cover Letter Tailorer</h3>
          <p className="text-gray-400 text-sm mt-1">Match your experience perfectly to any job description.</p>
        </div>
      </div>

      <div className="space-y-6">
        {/* Input Areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Resume Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-300">
                Your Current Resume
              </label>
              <span className={`text-xs ${resumeText.length > 3000 ? 'text-red-400' : 'text-gray-500'}`}>
                {resumeText.length}/3000
              </span>
            </div>
            <div className="relative">
              <textarea
                value={resumeText}
                maxLength={3000}
                onChange={(e) => setResumeText(e.target.value)}
                placeholder="Paste your resume text, experience, or LinkedIn summary here..."
                className="w-full h-48 bg-gray-900/50 border border-gray-700 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none transition-all"
              />
            </div>
          </div>

          {/* Job Description Input */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-medium text-gray-300">
                Job Description
              </label>
              <span className={`text-xs ${jobDescription.length > 3000 ? 'text-red-400' : 'text-gray-500'}`}>
                {jobDescription.length}/3000
              </span>
            </div>
            <div className="relative">
              <textarea
                value={jobDescription}
                maxLength={3000}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste the target job description here..."
                className="w-full h-48 bg-gray-900/50 border border-gray-700 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none transition-all"
              />
            </div>
          </div>
        </div>

        {/* Clear Button (if either has text) */}
        {(resumeText || jobDescription) && (
          <div className="flex justify-end">
            <button
              onClick={handleClear}
              className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-text-strong transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              Clear Inputs
            </button>
          </div>
        )}

        {/* Action Button */}
        <button
          onClick={handleGenerate}
          disabled={!resumeText.trim() || !jobDescription.trim() || isGenerating}
          className="w-full py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 text-white rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-amber-500/25"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Tailoring your application...
            </>
          ) : (
            <>
              <FileText className="w-5 h-5" />
              Generate Tailored Resume & Cover Letter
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
                <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
                <label className="block text-sm font-medium text-amber-400">
                  AI is analyzing keywords and writing your cover letter...
                </label>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 space-y-6">
                <div className="space-y-3">
                  <div className="h-6 bg-gray-800 rounded animate-pulse w-1/3 mb-4"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-5/6"></div>
                </div>
                <div className="space-y-3">
                  <div className="h-6 bg-gray-800 rounded animate-pulse w-1/4 mb-4"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-full"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-4/5"></div>
                  <div className="h-4 bg-gray-800 rounded animate-pulse w-3/4"></div>
                </div>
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
                  Your Tailored Application
                </label>
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-text-strong transition-colors"
                >
                  {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy'}
                </button>
              </div>
              <div className="bg-gray-900/80 border border-gray-700 rounded-xl p-5 text-gray-200 leading-relaxed prose prose-invert max-w-none prose-h3:text-amber-400 prose-h3:mt-6 prose-h3:mb-4 first:prose-h3:mt-0 prose-li:marker:text-amber-500">
                <ReactMarkdown>{resultText}</ReactMarkdown>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
