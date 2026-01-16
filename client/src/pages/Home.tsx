import { useState, useMemo } from "react";
import { commands, categories, Command } from "@/lib/command-data";
import { Search, Terminal, ChevronRight, Copy, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredCommands = useMemo(() => {
    return commands.filter((cmd) => {
      const matchesSearch =
        cmd.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cmd.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        cmd.category.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = selectedCategory ? cmd.category === selectedCategory : true;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="min-h-screen flex flex-col font-mono">
      {/* Hero Section */}
      <header className="border-b-4 border-black bg-white p-6 md:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 opacity-20 pointer-events-none transform rotate-12 translate-x-16 -translate-y-16">
           <img src="/images/cli-icon.png" alt="CLI Icon" className="w-full h-full object-contain" />
        </div>
        
        <div className="container mx-auto relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-black text-white flex items-center justify-center border-2 border-black shadow-[4px_4px_0px_0px_#00ff41]">
              <Terminal size={32} />
            </div>
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter">
              GH CLI <span className="text-[#00ff41] bg-black px-2">REF</span>
            </h1>
          </div>
          
          <p className="text-xl md:text-2xl font-bold max-w-2xl mb-8 border-l-8 border-[#00ff41] pl-4 py-2 bg-white">
            The unofficial, brutalist reference guide for the GitHub Command Line Interface.
          </p>

          {/* Search Bar */}
          <div className="relative max-w-3xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-6 w-6 text-black" />
            </div>
            <input
              type="text"
              placeholder="SEARCH COMMANDS (e.g. 'repo list', 'auth')..."
              className="w-full pl-14 pr-4 py-4 text-lg md:text-xl font-bold border-4 border-black shadow-[8px_8px_0px_0px_#000000] focus:outline-none focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[6px_6px_0px_0px_#000000] transition-all placeholder:text-gray-500 uppercase"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <div className="flex-1 container mx-auto p-4 md:p-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar / Category Filter */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-8">
            <h2 className="text-xl font-black uppercase mb-4 border-b-4 border-black pb-2 inline-block">
              Categories
            </h2>
            <div className="flex flex-row md:flex-col gap-2 overflow-x-auto md:overflow-visible pb-4 md:pb-0">
              <button
                onClick={() => setSelectedCategory(null)}
                className={cn(
                  "neo-button text-left whitespace-nowrap",
                  selectedCategory === null ? "bg-black text-[#00ff41]" : "hover:bg-[#f0f0f0]"
                )}
              >
                ALL COMMANDS
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    "neo-button text-left whitespace-nowrap",
                    selectedCategory === cat ? "bg-black text-[#00ff41]" : "hover:bg-[#f0f0f0]"
                  )}
                >
                  {cat.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-black uppercase bg-[#fff500] px-2 py-1 border-2 border-black inline-block shadow-[4px_4px_0px_0px_#000000]">
              {selectedCategory ? `${selectedCategory} COMMANDS` : "ALL COMMANDS"}
            </h2>
            <span className="font-bold text-sm bg-black text-white px-3 py-1">
              {filteredCommands.length} FOUND
            </span>
          </div>

          <div className="grid gap-8">
            {filteredCommands.length > 0 ? (
              filteredCommands.map((cmd) => (
                <CommandCard key={cmd.id} command={cmd} onCopy={handleCopy} copiedId={copiedId} />
              ))
            ) : (
              <div className="neo-card p-12 text-center bg-[#f0f0f0]">
                <p className="text-xl font-bold mb-4">NO COMMANDS FOUND</p>
                <button 
                  onClick={() => {setSearchQuery(""); setSelectedCategory(null);}}
                  className="neo-button bg-[#ff3333] text-white border-black"
                >
                  RESET FILTERS
                </button>
              </div>
            )}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t-4 border-black bg-black text-white p-8 mt-12">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <Terminal size={24} className="text-[#00ff41]" />
            <span className="font-bold text-xl">GH CLI REF</span>
          </div>
          <p className="font-mono text-sm text-gray-400">
            Generated by Manus AI. Not affiliated with GitHub.
          </p>
        </div>
      </footer>
    </div>
  );
}

function CommandCard({ 
  command, 
  onCopy, 
  copiedId 
}: { 
  command: Command; 
  onCopy: (text: string, id: string) => void; 
  copiedId: string | null; 
}) {
  return (
    <div className="neo-card p-0 overflow-hidden group">
      {/* Card Header */}
      <div className="bg-black text-white p-4 flex justify-between items-start border-b-2 border-black">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#00ff41] text-black text-xs font-bold px-2 py-0.5 uppercase border border-white">
              {command.category}
            </span>
          </div>
          <h3 className="text-2xl font-black tracking-tight font-mono text-white group-hover:text-[#00ff41] transition-colors">
            {command.name}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-6 bg-white">
        <p className="text-lg font-medium mb-6 border-l-4 border-black pl-4">
          {command.description}
        </p>

        {/* Syntax */}
        <div className="mb-6">
          <h4 className="text-sm font-black uppercase text-gray-500 mb-2">Syntax</h4>
          <div className="bg-[#f0f0f0] border-2 border-black p-3 font-mono text-sm font-bold flex items-center gap-2">
            <ChevronRight size={16} className="text-[#ff3333]" />
            {command.syntax}
          </div>
        </div>

        {/* Examples */}
        <div>
          <h4 className="text-sm font-black uppercase text-gray-500 mb-2">Examples</h4>
          <div className="space-y-3">
            {command.examples.map((example, idx) => {
              const exampleId = `${command.id}-ex-${idx}`;
              const isCopied = copiedId === exampleId;
              
              return (
                <div key={idx} className="relative">
                  <p className="text-xs font-bold uppercase mb-1 text-gray-600">
                    {example.description}
                  </p>
                  <div className="bg-black text-[#00ff41] p-3 border-2 border-black font-mono text-sm flex justify-between items-center group/code shadow-[4px_4px_0px_0px_#cccccc]">
                    <span>{example.code}</span>
                    <button
                      onClick={() => onCopy(example.code, exampleId)}
                      className="text-white hover:text-white opacity-0 group-hover/code:opacity-100 transition-opacity focus:opacity-100"
                      title="Copy to clipboard"
                    >
                      {isCopied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Flags (if any) */}
        {command.flags && (
          <div className="mt-6 pt-4 border-t-2 border-dashed border-gray-300">
            <h4 className="text-sm font-black uppercase text-gray-500 mb-2">Key Flags</h4>
            <div className="grid gap-2">
              {command.flags.map((flag, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm">
                  <code className="bg-[#fff500] px-1 border border-black font-bold whitespace-nowrap">
                    {flag.name}
                  </code>
                  <span className="text-gray-700 font-medium">{flag.description}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
