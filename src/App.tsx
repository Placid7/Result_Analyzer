import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUp, 
  ArrowDown, 
  Eye, 
  RotateCcw, 
  BookOpen, 
  Gamepad2, 
  Info,
  AlertCircle,
  CheckCircle2,
  Layers
} from 'lucide-react';
import { StackState, StackElement } from './types';
import { INITIAL_STACK_STATE, COLORS, CHALLENGES } from './constants';

export default function App() {
  const [stack, setStack] = useState<StackState>(INITIAL_STACK_STATE);
  const [inputValue, setInputValue] = useState('');
  const [message, setMessage] = useState({ text: 'Welcome to Stack Lab!', type: 'info' });
  const [activeTab, setActiveTab] = useState<'learn' | 'play'>('learn');
  const [currentChallengeIdx, setCurrentChallengeIdx] = useState(0);
  const [gameOutput, setGameOutput] = useState<string[]>([]);

  // Auto-hide message
  useEffect(() => {
    const timer = setTimeout(() => {
      if (message.text !== 'Welcome to Stack Lab!') {
        setMessage({ text: '', type: 'info' });
      }
    }, 3000);
    return () => clearTimeout(timer);
  }, [message]);

  const push = (val: string | number) => {
    if (stack.elements.length >= stack.maxSize) {
      setMessage({ text: 'OVERFLOW! Stack is full.', type: 'error' });
      return;
    }
    const newElement: StackElement = {
      id: Math.random().toString(36).substr(2, 9),
      value: val,
      color: COLORS[stack.elements.length % COLORS.length]
    };
    setStack(prev => ({
      ...prev,
      elements: [...prev.elements, newElement],
      top: prev.top + 1
    }));
    setMessage({ text: `PUSH: ${val} added to stack.`, type: 'success' });
  };

  const pop = () => {
    if (stack.elements.length === 0) {
      setMessage({ text: 'UNDERFLOW! Stack is empty.', type: 'error' });
      return;
    }
    const popped = stack.elements[stack.elements.length - 1];
    setStack(prev => ({
      ...prev,
      elements: prev.elements.slice(0, -1),
      top: prev.top - 1
    }));
    setMessage({ text: `POP: ${popped.value} removed from stack.`, type: 'success' });
    return popped.value;
  };

  const peek = () => {
    if (stack.elements.length === 0) {
      setMessage({ text: 'Stack is empty. Nothing to peek.', type: 'error' });
      return;
    }
    const topVal = stack.elements[stack.elements.length - 1].value;
    setMessage({ text: `PEEK: Top element is ${topVal}`, type: 'info' });
  };

  const resetStack = () => {
    setStack(INITIAL_STACK_STATE);
    setGameOutput([]);
    setMessage({ text: 'Stack reset.', type: 'info' });
  };

  const handlePushSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      push(inputValue.trim());
      setInputValue('');
    }
  };

  const currentChallenge = CHALLENGES[currentChallengeIdx];

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#212529] font-sans selection:bg-blue-100">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Layers size={24} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-gray-900">StackMaster</h1>
              <p className="text-xs text-gray-500 font-medium uppercase tracking-wider">Class 12 CBSE Computer Science</p>
            </div>
          </div>
          
          <nav className="flex bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => setActiveTab('learn')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'learn' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <BookOpen size={16} />
              Learn Mode
            </button>
            <button 
              onClick={() => setActiveTab('play')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${activeTab === 'play' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Gamepad2 size={16} />
              Challenge Mode
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Visualizer */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8 flex flex-col items-center min-h-[500px] relative overflow-hidden">
            <div className="absolute top-4 right-4 flex items-center gap-2 text-xs font-mono text-gray-400">
              <div className={`w-2 h-2 rounded-full ${stack.elements.length === stack.maxSize ? 'bg-red-500 animate-pulse' : 'bg-green-500'}`}></div>
              {stack.elements.length === stack.maxSize ? 'OVERFLOW' : stack.elements.length === 0 ? 'EMPTY' : 'ACTIVE'}
            </div>

            <h2 className="text-lg font-bold mb-8 self-start flex items-center gap-2">
              Visual Stack 
              <span className="text-sm font-normal text-gray-400">(LIFO)</span>
            </h2>

            {/* The Stack Container */}
            <div className="relative w-48 h-[350px] border-x-4 border-b-4 border-gray-800 rounded-b-xl flex flex-col-reverse items-center p-1 bg-gray-50/50">
              <AnimatePresence mode="popLayout">
                {stack.elements.map((el, index) => (
                  <motion.div
                    key={el.id}
                    layout
                    initial={{ y: -100, opacity: 0, scale: 0.8 }}
                    animate={{ y: 0, opacity: 1, scale: 1 }}
                    exit={{ x: 100, opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', damping: 20, stiffness: 300 }}
                    className="w-full h-10 mb-1 rounded-md flex items-center justify-center text-white font-bold shadow-md relative group"
                    style={{ backgroundColor: el.color }}
                  >
                    {el.value}
                    {index === stack.elements.length - 1 && (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="absolute -left-16 flex items-center gap-1 text-blue-600 font-bold text-xs"
                      >
                        TOP <ArrowUp size={12} />
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {/* Empty state indicator */}
              {stack.elements.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center text-gray-300 pointer-events-none">
                  <p className="text-sm font-medium italic">Stack is empty</p>
                </div>
              )}
            </div>

            {/* Stack Info */}
            <div className="mt-8 grid grid-cols-2 gap-4 w-full">
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Top Pointer</p>
                <p className="text-xl font-mono font-bold text-gray-800">{stack.top}</p>
              </div>
              <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1">Size / Max</p>
                <p className="text-xl font-mono font-bold text-gray-800">{stack.elements.length} / {stack.maxSize}</p>
              </div>
            </div>
          </div>

          {/* Controls */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-gray-400 mb-4">Operations</h3>
            <div className="flex flex-col gap-4">
              <form onSubmit={handlePushSubmit} className="flex gap-2">
                <input 
                  type="text" 
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder="Enter value..."
                  className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors disabled:opacity-50"
                  disabled={!inputValue.trim()}
                >
                  <ArrowUp size={18} /> PUSH
                </button>
              </form>
              <div className="grid grid-cols-3 gap-2">
                <button 
                  onClick={pop}
                  className="bg-red-50 hover:bg-red-100 text-red-600 px-4 py-3 rounded-xl font-bold flex flex-col items-center justify-center gap-1 transition-colors border border-red-100"
                >
                  <ArrowDown size={20} />
                  <span className="text-xs">POP</span>
                </button>
                <button 
                  onClick={peek}
                  className="bg-amber-50 hover:bg-amber-100 text-amber-600 px-4 py-3 rounded-xl font-bold flex flex-col items-center justify-center gap-1 transition-colors border border-amber-100"
                >
                  <Eye size={20} />
                  <span className="text-xs">PEEK</span>
                </button>
                <button 
                  onClick={resetStack}
                  className="bg-gray-50 hover:bg-gray-100 text-gray-600 px-4 py-3 rounded-xl font-bold flex flex-col items-center justify-center gap-1 transition-colors border border-gray-200"
                >
                  <RotateCcw size={20} />
                  <span className="text-xs">RESET</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Content */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          
          {/* Status Message */}
          <AnimatePresence mode="wait">
            {message.text && (
              <motion.div
                key={message.text}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className={`p-4 rounded-2xl border flex items-center gap-3 shadow-sm ${
                  message.type === 'error' ? 'bg-red-50 border-red-100 text-red-700' :
                  message.type === 'success' ? 'bg-green-50 border-green-100 text-green-700' :
                  'bg-blue-50 border-blue-100 text-blue-700'
                }`}
              >
                {message.type === 'error' ? <AlertCircle size={20} /> : 
                 message.type === 'success' ? <CheckCircle2 size={20} /> : 
                 <Info size={20} />}
                <p className="font-semibold text-sm">{message.text}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {activeTab === 'learn' ? (
            <div className="space-y-6">
              <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <h2 className="text-2xl font-bold mb-4 text-gray-900">What is a Stack?</h2>
                <p className="text-gray-600 leading-relaxed mb-6">
                  A Stack is a linear data structure that follows the <span className="font-bold text-blue-600">LIFO (Last In First Out)</span> principle. 
                  Think of it like a stack of plates: the last plate you put on top is the first one you'll take off.
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
                    <h4 className="font-bold text-blue-800 mb-2 flex items-center gap-2">
                      <ArrowUp size={16} /> PUSH Operation
                    </h4>
                    <p className="text-xs text-blue-700">Adding an element to the top of the stack. If the stack is full, it results in <span className="font-bold">OVERFLOW</span>.</p>
                  </div>
                  <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                    <h4 className="font-bold text-red-800 mb-2 flex items-center gap-2">
                      <ArrowDown size={16} /> POP Operation
                    </h4>
                    <p className="text-xs text-red-700">Removing the top element. If the stack is empty, it results in <span className="font-bold">UNDERFLOW</span>.</p>
                  </div>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                  Real-World Examples
                </h2>
                <div className="space-y-4">
                  {[
                    { title: "Undo/Redo Mechanism", desc: "Every time you type, the action is PUSHED. When you press Ctrl+Z, the last action is POPPED.", icon: <RotateCcw className="text-purple-500" /> },
                    { title: "Browser History", desc: "The back button pops the current URL and shows the previous one from the stack.", icon: <Eye className="text-blue-500" /> },
                    { title: "Function Calls", desc: "Programming languages use a 'Call Stack' to keep track of active functions.", icon: <Layers className="text-orange-500" /> }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 p-4 hover:bg-gray-50 rounded-xl transition-colors border border-transparent hover:border-gray-100">
                      <div className="mt-1">{item.icon}</div>
                      <div>
                        <h4 className="font-bold text-gray-800">{item.title}</h4>
                        <p className="text-sm text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <div className="space-y-6">
              <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{currentChallenge.title}</h2>
                    <p className="text-gray-500 text-sm mt-1">Challenge {currentChallengeIdx + 1} of {CHALLENGES.length}</p>
                  </div>
                  <div className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                    +50 XP
                  </div>
                </div>

                <div className="bg-gray-900 rounded-xl p-6 mb-6 text-white font-mono text-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-2 opacity-10">
                    <Gamepad2 size={80} />
                  </div>
                  <p className="text-blue-400 mb-2">// Mission Objective</p>
                  <p className="leading-relaxed">{currentChallenge.description}</p>
                  <div className="mt-4 pt-4 border-t border-gray-800 flex flex-col gap-2">
                    <p><span className="text-green-400">Input:</span> "{currentChallenge.initialInput}"</p>
                    <p><span className="text-amber-400">Target:</span> "{currentChallenge.targetOutput}"</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex-1 p-4 bg-amber-50 rounded-xl border border-amber-100 flex gap-3">
                    <Info className="text-amber-600 shrink-0" size={20} />
                    <p className="text-xs text-amber-800 leading-relaxed">
                      <span className="font-bold">Pro Tip:</span> {currentChallenge.hint}
                    </p>
                  </div>
                  <button 
                    onClick={() => setCurrentChallengeIdx((prev) => (prev + 1) % CHALLENGES.length)}
                    className="text-sm font-bold text-blue-600 hover:underline"
                  >
                    Next Challenge
                  </button>
                </div>
              </section>

              <section className="bg-white rounded-2xl border border-gray-200 shadow-sm p-8">
                <h3 className="text-lg font-bold mb-4">Your Progress</h3>
                <div className="flex flex-wrap gap-2">
                  {stack.elements.length > 0 ? (
                    stack.elements.map((el, i) => (
                      <div key={i} className="px-3 py-1 bg-gray-100 rounded-lg text-xs font-bold border border-gray-200">
                        {el.value}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-400 italic">No elements in stack yet...</p>
                  )}
                </div>
                
                <div className="mt-8 flex justify-end">
                  <button 
                    onClick={() => {
                      const result = stack.elements.map(e => e.value).reverse().join(',');
                      if (result === currentChallenge.targetOutput || stack.elements.map(e => e.value).join('') === currentChallenge.targetOutput) {
                        setMessage({ text: 'CHALLENGE COMPLETE! You mastered the stack!', type: 'success' });
                      } else {
                        setMessage({ text: 'Not quite right yet. Keep trying!', type: 'info' });
                      }
                    }}
                    className="bg-gray-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-black transition-colors"
                  >
                    Check Answer
                  </button>
                </div>
              </section>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-gray-200 mt-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-sm text-gray-500">© 2026 StackMaster Education. Designed for CBSE Class 12 CS.</p>
          <div className="flex gap-6">
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-blue-600 uppercase tracking-widest">Documentation</a>
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-blue-600 uppercase tracking-widest">Source Code</a>
            <a href="#" className="text-xs font-bold text-gray-400 hover:text-blue-600 uppercase tracking-widest">Feedback</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
