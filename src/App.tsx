/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  Phone, 
  Printer, 
  RefreshCw, 
  GraduationCap, 
  Code, 
  Mail,
  CheckCircle2,
  FileText,
  Clock,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { mcqs, shortQuestions, longQuestions, MCQ, ShortQuestion, LongQuestion } from './data/questions';

export default function App() {
  const [examPaper, setExamPaper] = useState<{
    mcqs: MCQ[];
    shortQuestions: ShortQuestion[];
    longQuestions: LongQuestion[];
  } | null>(null);

  const [isGenerating, setIsGenerating] = useState(false);
  const paperRef = useRef<HTMLDivElement>(null);

  const generatePaper = () => {
    setIsGenerating(true);
    
    // Simulate generation delay for effect
    setTimeout(() => {
      const selectedMcqs = [...mcqs].sort(() => 0.5 - Math.random()).slice(0, 12);
      const selectedShort = [...shortQuestions].sort(() => 0.5 - Math.random()).slice(0, 11);
      const selectedLong = [...longQuestions].sort(() => 0.5 - Math.random()).slice(0, 6);

      setExamPaper({
        mcqs: selectedMcqs,
        shortQuestions: selectedShort,
        longQuestions: selectedLong
      });
      setIsGenerating(false);
    }, 800);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-soft-white font-sans text-primary-slate selection:bg-accent-green/20">
      {/* Sidebar / Educator Profile - Hidden on Print */}
      <aside className="print:hidden w-full md:w-[320px] bg-primary-slate text-white p-8 flex flex-col items-center border-b-4 md:border-b-0 md:border-r-4 border-accent-green shrink-0">
        <div className="text-center mb-8 mt-4">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h1 className="text-xl font-bold mb-2">Husnain Ur Rehman Awan</h1>
            <p className="text-xs opacity-80 leading-relaxed mb-6">
              Chemistry Educator & Coding Enthusiast<br />
              FBISE Specialist (SLO Expert)
            </p>
            <Separator className="bg-white/10 mb-6" />
            <p className="text-sm leading-relaxed opacity-90 text-left">
              Welcome, students! With a deep background in chemistry instruction and a passion for technology, I've built this engine to align perfectly with board cognitive weightages (Knowledge, Understanding, Application).
            </p>
          </motion.div>
        </div>

        {/* Contact Box */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-auto w-full bg-accent-green rounded-xl p-5 text-white shadow-lg text-center"
        >
          <div className="flex flex-col items-center gap-2">
            <Phone className="w-5 h-5" />
            <h3 className="text-sm font-bold">Available for Tuitions & Online Classes</h3>
            <div className="mt-2 text-xs font-medium bg-black/10 py-2 px-3 rounded-lg w-full">
              📞 WhatsApp: 03214176304
            </div>
          </div>
        </motion.div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 flex flex-col overflow-y-auto">
        {/* Generator Controls - Hidden on Print */}
        <div className="print:hidden flex flex-col items-center mb-10">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-2">10th Class Board Pattern (FBISE)</h2>
            <p className="text-slate-500 text-sm">Generate your board-aligned exam with a single click.</p>
          </div>

          <Button 
            onClick={generatePaper} 
            disabled={isGenerating}
            size="lg"
            className="bg-primary-slate hover:bg-secondary-slate text-white px-10 py-7 text-lg rounded-full shadow-xl transition-all hover:scale-105 active:scale-95"
          >
            {isGenerating ? (
              <>
                <RefreshCw className="mr-2 h-5 w-5 animate-spin" />
                Generating Paper...
              </>
            ) : (
              "Generate 3-Hour Mock Paper (65 Marks)"
            )}
          </Button>

          {examPaper && (
            <div className="flex flex-col items-center gap-4 mt-8">
              <div className="flex gap-4">
                <Button 
                  onClick={generatePaper} 
                  variant="outline"
                  className="rounded-lg border-border-custom text-primary-slate"
                >
                  <RefreshCw className="mr-2 h-4 w-4" />
                  Regenerate
                </Button>
                <Button 
                  onClick={() => window.print()}
                  className="bg-secondary-slate hover:bg-primary-slate text-white rounded-lg shadow-md"
                >
                  <Printer className="mr-2 h-4 w-4" />
                  Print to PDF
                </Button>
              </div>
              <p className="text-[10px] text-slate-400 italic">
                Note: If the print dialog doesn't open, please open the app in a new tab using the icon in the top right.
              </p>
            </div>
          )}
        </div>

        {/* Exam Paper Display */}
        <div className="flex-1 flex flex-col">
          <AnimatePresence mode="wait">
            {!examPaper ? (
              <motion.div 
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="print:hidden flex-1 flex flex-col items-center justify-center text-slate-300 border-2 border-dashed border-slate-200 rounded-2xl p-12"
              >
                <FileText size={64} className="mb-4 opacity-20" />
                <p className="text-lg font-medium">Click generate to create your board-aligned exam.</p>
              </motion.div>
            ) : (
              <motion.div
                key="exam-paper"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-white shadow-xl rounded-xl border border-border-custom p-8 md:p-12 print:p-0 print:shadow-none print:border-none relative"
              >
                {/* Paper Header */}
                <div className="text-center mb-10 border-b-2 border-black pb-6">
                  <h2 className="text-xl font-bold uppercase tracking-wider mb-1">CHEMISTRY SSC-II MOCK EXAM</h2>
                  <div className="flex justify-center items-center gap-6 text-xs font-bold mt-4">
                    <span>Time Allowed: 3 Hours</span>
                    <span>Total Marks: 65</span>
                  </div>
                </div>

                {/* Section A: MCQs */}
                <section className="mb-10">
                  <div className="bg-slate-100 px-4 py-2 font-bold mb-6 border-l-4 border-primary-slate flex justify-between items-center">
                    <h4 className="uppercase text-sm">Section A: MCQs</h4>
                    <span className="text-xs">(12 Marks)</span>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {examPaper.mcqs.map((q, idx) => (
                      <div key={q.id} className="text-sm">
                        <p className="font-bold mb-2 text-slate-800">Q{idx + 1}. {q.question}</p>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1 pl-4">
                          {q.options.map((opt, optIdx) => (
                            <div key={optIdx} className="flex items-center gap-2">
                              <span className="font-bold text-[10px]">({String.fromCharCode(97 + optIdx)})</span>
                              <span>{opt}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section B: Short Questions */}
                <section className="mb-10">
                  <div className="bg-slate-100 px-4 py-2 font-bold mb-6 border-l-4 border-primary-slate flex justify-between items-center">
                    <h4 className="uppercase text-sm">Section B: Short Answer Questions</h4>
                    <span className="text-xs">(33 Marks)</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {examPaper.shortQuestions.map((q, idx) => (
                      <div key={q.id} className="text-sm flex gap-3">
                        <span className="font-bold min-w-[2rem]">Q{idx + 1}.</span>
                        <p className="text-slate-800">{q.question}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Section C: Long Questions */}
                <section>
                  <div className="bg-slate-100 px-4 py-2 font-bold mb-6 border-l-4 border-primary-slate flex justify-between items-center">
                    <h4 className="uppercase text-sm">Section C: Long Answer Questions</h4>
                    <span className="text-xs">(20 Marks)</span>
                  </div>
                  <div className="grid grid-cols-1 gap-6">
                    {examPaper.longQuestions.map((q, idx) => (
                      <div key={q.id} className="text-sm flex gap-3">
                        <span className="font-bold min-w-[2rem]">Q{idx + 1}.</span>
                        <p className="text-slate-800 font-medium">{q.question}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Paper Footer */}
                <div className="mt-16 pt-6 border-t border-slate-100 text-center text-slate-400 text-[10px] italic">
                  <p>Includes: Stoichiometry, Electrolysis, Kinetics, Salts, Organic Chemistry, & Macromolecules.</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer - Hidden on Print */}
      <footer className="print:hidden bg-primary-slate text-white/40 py-8 border-t border-white/10 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="flex justify-center gap-6 mb-4">
            <a href="#" className="hover:text-white transition-colors"><Mail size={18} /></a>
            <a href="#" className="hover:text-white transition-colors"><Phone size={18} /></a>
          </div>
          <p className="text-xs mb-1">© 2024 Chemistry Mock Exam Generator. All rights reserved.</p>
          <p className="text-[10px] opacity-50">Designed for FBISE 10th Class Students strictly following SLO guidelines.</p>
        </div>
      </footer>

      {/* Print-only styles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @media print {
          body {
            background-color: white !important;
            color: black !important;
          }
          .print\\:hidden {
            display: none !important;
          }
          @page {
            margin: 1.5cm;
          }
        }
      `}} />
    </div>
  );
}
