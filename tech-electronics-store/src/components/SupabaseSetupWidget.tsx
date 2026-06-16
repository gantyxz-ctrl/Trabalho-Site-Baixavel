import React, { useState } from "react";
import { Database, CheckCircle, AlertCircle, Copy, Check, Shield } from "lucide-react";
import { isSupabaseConfigured, SUPABASE_SETUP_SQL } from "../supabaseClient";

interface SupabaseSetupWidgetProps {
  isDarkMode: boolean;
}

export default function SupabaseSetupWidget({ isDarkMode }: SupabaseSetupWidgetProps) {
  const [copiedSql, setCopiedSql] = useState(false);
  const isConnected = isSupabaseConfigured();

  const handleCopySql = () => {
    navigator.clipboard.writeText(SUPABASE_SETUP_SQL);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 3000);
  };

  return (
    <div className="space-y-6 mt-8">
      <div className={`p-6 rounded-2xl border ${
        isDarkMode ? "bg-slate-900/40 border-[#1E293B]" : "bg-white border-[#E2E8F0]"
      }`}>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 border-b border-slate-805/30 pb-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border ${
              isConnected 
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" 
                : "bg-amber-500/10 text-amber-500 border-amber-500/20"
            }`}>
              <Database size={20} />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-tight">Supabase Sync Diagnostics</h3>
              <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
                Validate active relational schemas and data replication pipelines.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black ${
              isConnected 
                ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30" 
                : "bg-amber-500/15 text-amber-500 border border-amber-500/30"
            }`}>
              <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-400 animate-pulse" : "bg-amber-400"}`} />
              {isConnected ? "Live Database Pipeline Connected" : "Local Sandbox Offline Mode"}
            </span>
          </div>
        </div>

        {isConnected ? (
          <div className="space-y-4">
            <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 text-xs text-slate-300 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <CheckCircle size={15} className="text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white block mb-1">State Sync Activated!</span>
                  <p className="text-slate-450 text-[11px]">
                    The application successfully initialized the standard Supabase SDK client wrapper using your public anonymous proxy keys.
                    All manual client checkouts, live visitor drift transactions, background shopper simulators, and fulfillment status dispatch advances will update PostgreSQL records instantly.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-[#111827] border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                <span className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider font-bold">Proxy Host URL</span>
                <span className="font-mono text-xs text-indigo-400 break-all bg-slate-950/40 px-2 py-1 rounded block">
                  {(import.meta as any).env.VITE_SUPABASE_URL || "https://xxx.supabase.co"}
                </span>
              </div>
              <div className={`p-4 rounded-xl border ${isDarkMode ? "bg-[#111827] border-slate-800" : "bg-slate-50 border-slate-200"}`}>
                <span className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider font-bold">Authentication Client Strategy</span>
                <span className="font-mono text-xs text-violet-400 break-all bg-slate-950/40 px-2 py-1 rounded block select-none">
                  Row Level Security (Anon Gateway Client API Key Auth)
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            <div className={`p-4 rounded-xl border ${
              isDarkMode ? "bg-amber-500/5 border-amber-500/25" : "bg-amber-500/5 border-amber-500/20"
            } text-xs text-slate-300 leading-relaxed`}>
              <div className="flex items-start gap-2.5">
                <AlertCircle size={15} className="text-amber-500 shrink-0 mt-0.5" />
                <div className="space-y-1.5 flex-1">
                  <span className="font-bold text-amber-500 block">Supabase Connection Missing</span>
                  <p className={`text-[11px] ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
                    To enable live persistence for checkout orders and catalogs, you should configure your Supabase variables in the setting panel.
                  </p>
                  <div className={`p-2.5 rounded bg-slate-950/60 font-mono text-[11px] space-y-1 select-all ${
                    isDarkMode ? "text-slate-400" : "text-amber-300"
                  }`}>
                    <div>VITE_SUPABASE_URL="https://[YOUR-PROJECT-ID].supabase.co"</div>
                    <div>VITE_SUPABASE_ANON_KEY="[YOUR-ANON-PUBLIC-ROLE-KEY]"</div>
                  </div>
                  <p className={`text-[11px] leading-normal ${isDarkMode ? "text-slate-500" : "text-slate-550"} pt-1`}>
                    💡 *Note:* The storefront operates beautifully in mock-persistence mode if those keys are unset, assuring perfect validation without blocking checkout paths.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* SQL Setup Instructions */}
      <div className={`p-6 rounded-2xl border ${
        isDarkMode ? "bg-slate-900/40 border-[#1E293B]" : "bg-white border-[#E2E8F0]"
      }`}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="space-y-1">
            <h4 className="font-bold text-sm tracking-tight flex items-center gap-2">
              <Shield size={15} className="text-purple-400" />
              <span>Supabase Postgres Layout Script (DDL)</span>
            </h4>
            <p className={`text-xs ${isDarkMode ? "text-[#94A3B8]" : "text-slate-500"}`}>
              Copy and execute this script inside your Supabase <strong>SQL Editor</strong> console tab. It creates matching schema tables (<code className="font-mono text-[#7C3AED]">products</code> & <code className="font-mono text-[#7C3AED]">orders</code>) and binds standard CRUD Row Level Security policies.
            </p>
          </div>
          <button
            onClick={handleCopySql}
            className={`cursor-pointer p-2 rounded-lg border text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
              copiedSql
                ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-400 animate-pulse"
                : isDarkMode
                  ? "bg-[#111827] border-[#1E293B] text-[#94A3B8] hover:text-white"
                  : "bg-slate-50 border-slate-200 text-slate-500 hover:text-black"
            }`}
          >
            {copiedSql ? <Check size={14} /> : <Copy size={13} />}
            <span>{copiedSql ? "SQL Copied!" : "Copy SQL Script"}</span>
          </button>
        </div>

        {/* Code display screen */}
        <div className="relative rounded-xl overflow-hidden border border-slate-805/45 font-mono text-[10.5px] leading-relaxed select-all">
          <div className="bg-slate-900 text-slate-400 py-1.5 px-4 text-[9px] uppercase tracking-wider font-extrabold border-b border-slate-805/45 flex justify-between">
            <span>Database Schema Seed.sql</span>
            <span className="text-violet-400">POSTGRESQL DIALECT</span>
          </div>
          <pre className="p-4 bg-slate-950 font-mono text-slate-300 max-h-64 overflow-y-auto whitespace-pre-wrap leading-normal scrollbar-thin">
            {SUPABASE_SETUP_SQL}
          </pre>
        </div>
      </div>
    </div>
  );
}
