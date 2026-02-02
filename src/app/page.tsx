"use client";

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { Upload, Sparkles, Copy, Check, Image as ImageIcon, Loader2 } from 'lucide-react';

interface ClarifyResponse {
  instruction: string;
  recommended_model: string;
  reason: string;
}

export default function Home() {
  const [image, setImage] = useState<string | null>(null);
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ClarifyResponse | null>(null);
  const [copied, setCopied] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClarify = async () => {
    if (!image) return;

    setLoading(true);
    setResult(null);
    try {
      const res = await fetch('/api/clarify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image, description }),
      });

      if (!res.ok) {
        throw new Error('Failed to clarify idea');
      }

      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    if (result) {
      navigator.clipboard.writeText(result.instruction);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Header */}
      <header className="max-w-4xl mx-auto pt-12 pb-8 px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Loupe AI</h1>
        </div>
        <div className="text-sm font-medium text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
          MVP Demo
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Input Section */}
          <div className="space-y-6">
            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-indigo-500" />
                Step 1: Upload Idea
              </h2>

              <div
                onClick={() => fileInputRef.current?.click()}
                className={`relative group cursor-pointer border-2 border-dashed rounded-xl transition-all aspect-video flex flex-col items-center justify-center overflow-hidden
                  ${image ? 'border-indigo-200 bg-indigo-50/30' : 'border-slate-200 hover:border-indigo-400 hover:bg-slate-50'}`}
              >
                {image ? (
                  <>
                    <Image src={image} alt="Uploaded" fill className="object-cover" unoptimized />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <p className="text-white font-medium flex items-center gap-2">
                        <Upload className="w-5 h-5" /> Change Image
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center gap-2 text-slate-400">
                    <Upload className="w-10 h-10 mb-2 group-hover:text-indigo-500 transition-colors" />
                    <p className="font-medium group-hover:text-slate-600">Upload sketch or image</p>
                    <p className="text-xs">PNG, JPG up to 10MB</p>
                  </div>
                )}
                <input
                  type="file"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                />
              </div>
            </section>

            <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
              <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-500" />
                Step 2: Add Context
              </h2>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Optional: Describe your vision in one sentence..."
                className="w-full h-32 p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all resize-none text-slate-700"
              />

              <button
                onClick={handleClarify}
                disabled={!image || loading}
                className={`w-full mt-4 py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-all
                  ${!image || loading
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200 active:scale-[0.98]'}`}
              >
                {loading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <>
                    Clarify Idea
                    <Sparkles className="w-5 h-5" />
                  </>
                )}
              </button>
            </section>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <div className={`h-full rounded-2xl border transition-all duration-500 min-h-[400px] flex flex-col
              ${result ? 'bg-white border-indigo-100 shadow-xl shadow-indigo-50' : 'bg-slate-100/50 border-slate-200 border-dashed items-center justify-center'}`}>

              {!result && !loading && (
                <div className="text-center px-12 space-y-3">
                  <div className="w-16 h-16 bg-slate-200 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8 text-slate-400" />
                  </div>
                  <h3 className="font-semibold text-slate-500">No output yet</h3>
                  <p className="text-sm text-slate-400">Your clarified AI instructions will appear here after you click the button.</p>
                </div>
              )}

              {loading && (
                <div className="text-center space-y-4">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-indigo-900">Clarifying vision...</h3>
                    <p className="text-sm text-indigo-600/60">Loupe is analyzing your sketch</p>
                  </div>
                </div>
              )}

              {result && (
                <div className="p-8 flex flex-col h-full animate-in fade-in slide-in-from-bottom-4 duration-700">
                  <div className="flex-1 space-y-8">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Prompt Instruction</label>
                        <button
                          onClick={copyToClipboard}
                          className="text-indigo-600 hover:text-indigo-700 text-sm font-medium flex items-center gap-1.5 transition-colors"
                        >
                          {copied ? <><Check className="w-4 h-4" /> Copied!</> : <><Copy className="w-4 h-4" /> Copy Prompt</>}
                        </button>
                      </div>
                      <div className="p-5 bg-indigo-50/50 rounded-xl border border-indigo-100 text-indigo-950 font-medium leading-relaxed italic">
                        &quot;{result.instruction}&quot;
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-6">
                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">Recommended Model</label>
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg font-bold text-sm">
                          <Sparkles className="w-4 h-4 text-indigo-400" />
                          {result.recommended_model}
                        </div>
                      </div>

                      <div>
                        <label className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 block">Why this model?</label>
                        <p className="text-slate-600 leading-relaxed">
                          {result.reason}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 pt-8 border-t border-slate-100">
                    <p className="text-center text-xs text-slate-400">
                      Translate your vague ideas into professional results.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
