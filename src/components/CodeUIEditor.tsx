import React, { useState } from 'react';
import { Terminal, Play, CheckCircle2, Zap, Cpu, RefreshCw } from 'lucide-react';

export const CodeUIEditor: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'mern' | 'java' | 'api'>('mern');
  const [isRunning, setIsRunning] = useState(false);
  const [executionResult, setExecutionResult] = useState<{
    status: number;
    latency: string;
    throughput: string;
    timestamp: string;
  } | null>(null);

  const snippets = {
    mern: `// MERNStackApp.jsx - React + Express.js + MongoDB
import React, { useState, useEffect } from 'react';
import axios from 'axios';

export const MERNApp = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    // Express backend endpoint on MongoDB cluster
    axios.get('/api/v1/products')
      .then(res => setData(res.data));
  }, []);

  return <ResponsiveGrid items={data} speed="fast" />;
};`,
    java: `// SpringBootService.java - Java Spring Boot & MySQL Engine
package com.apixcode.service;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

@Service
public class WebEngineService {

    @Autowired
    private MySQLRepository repository;

    public ApiResponse buildModernWebsite(ProjectRequest req) {
        return repository.deployFullSolution(req.getId());
    }
}`,
    api: `// ApiXcodeDeployment.ts - Domain, Hosting & API Engine
import { ApiXcodeEngine } from '@apixcode/core';

export const deployService = async () => {
  const service = await ApiXcodeEngine.init({
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'SpringBoot'],
    features: ['Domain & Hosting', 'SEO Optimized', 'Fast Delivery']
  });

  return service.deployToProduction();
};`
  };

  const handleRunExecution = () => {
    setIsRunning(true);
    setExecutionResult(null);

    setTimeout(() => {
      setIsRunning(false);
      setExecutionResult({
        status: 200,
        latency: `${(Math.random() * 6 + 9).toFixed(1)}ms`,
        throughput: '15,200 req/s',
        timestamp: new Date().toLocaleTimeString()
      });
    }, 600);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      {/* Background Soft Glow Rings */}
      <div className="absolute -top-6 -right-6 w-72 h-72 bg-gradient-to-br from-blue-500/20 to-cyan-400/20 rounded-full blur-3xl -z-10 animate-pulse-glow" />
      <div className="absolute -bottom-6 -left-6 w-72 h-72 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl -z-10 animate-pulse-glow" />

      {/* Floating Top Badge */}
      <div className="absolute -top-4 -left-4 z-20 hidden sm:flex items-center gap-2 px-3.5 py-1.5 bg-white/90 backdrop-blur-md rounded-full border border-slate-200 shadow-md text-xs font-bold text-slate-800 animate-float">
        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
        <Zap className="w-3.5 h-3.5 text-blue-600" />
        <span>MERN & Java Experts</span>
      </div>

      {/* Floating Bottom Badge */}
      <div className="absolute -bottom-4 -right-4 z-20 hidden sm:flex items-center gap-2.5 px-4 py-2 bg-white/90 backdrop-blur-md rounded-2xl border border-slate-200 shadow-lg text-xs font-bold text-slate-800 animate-float" style={{ animationDelay: '1.5s' }}>
        <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
          <Cpu className="w-4 h-4" />
        </div>
        <div>
          <p className="text-[11px] text-slate-500 font-normal">ApiXcode Guarantee</p>
          <p className="text-xs font-extrabold text-slate-900 flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block"></span> 100% Satisfaction Guaranteed
          </p>
        </div>
      </div>

      {/* Main IDE Container */}
      <div className="rounded-2xl border border-slate-800/80 bg-slate-950 text-slate-100 shadow-2xl shadow-indigo-950/20 overflow-hidden font-code">
        
        {/* IDE Header Bar */}
        <div className="px-4 py-3 bg-slate-900/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <div className="ml-3 flex items-center gap-1.5 text-xs text-slate-400 font-sans font-medium">
              <Terminal className="w-3.5 h-3.5 text-blue-400" />
              <span>ApiXcode Studio v3.0</span>
            </div>
          </div>

          {/* Tab Controls */}
          <div className="flex items-center gap-1 bg-slate-950/80 p-1 rounded-lg border border-slate-800 font-sans text-xs">
            <button
              onClick={() => setActiveTab('mern')}
              className={`px-2.5 py-1 rounded-md transition-colors font-bold ${
                activeTab === 'mern'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              MERNApp.jsx
            </button>
            <button
              onClick={() => setActiveTab('java')}
              className={`px-2.5 py-1 rounded-md transition-colors font-bold ${
                activeTab === 'java'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              SpringBoot.java
            </button>
            <button
              onClick={() => setActiveTab('api')}
              className={`px-2.5 py-1 rounded-md transition-colors font-bold ${
                activeTab === 'api'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              DeployEngine.ts
            </button>
          </div>
        </div>

        {/* Code Area */}
        <div className="p-5 text-xs leading-relaxed text-slate-300 font-code overflow-x-auto min-h-[220px]">
          <pre className="whitespace-pre">
            <code>{snippets[activeTab]}</code>
          </pre>
        </div>

        {/* Console Execution Footer Bar */}
        <div className="px-4 py-3 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between font-sans">
          <div className="flex items-center gap-3">
            <button
              onClick={handleRunExecution}
              disabled={isRunning}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/20 text-xs font-bold transition-all disabled:opacity-50"
            >
              {isRunning ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>{isRunning ? 'Executing...' : 'Run MERN/Java Engine'}</span>
            </button>

            {executionResult && (
              <div className="flex items-center gap-3 text-[11px] font-mono text-emerald-400 animate-in fade-in">
                <span className="flex items-center gap-1 bg-emerald-950/60 border border-emerald-800/80 px-2 py-0.5 rounded font-bold">
                  HTTP {executionResult.status} OK
                </span>
                <span className="text-slate-400">Latency: <span className="text-cyan-400 font-bold">{executionResult.latency}</span></span>
              </div>
            )}
          </div>

          <div className="text-[11px] text-slate-500 hidden sm:flex items-center gap-1 font-bold">
            <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
            <span>Code • Build • Deploy</span>
          </div>
        </div>

      </div>
    </div>
  );
};
