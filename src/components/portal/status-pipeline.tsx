"use client";

import { cn } from "@/lib/utils";

const STAGES = [
  "DISCOVERY",
  "PROPOSAL",
  "DESIGN",
  "DEVELOPMENT",
  "TESTING",
  "DEPLOYMENT",
  "MAINTENANCE"
];

export function StatusPipeline({ currentStatus }: { currentStatus: string }) {
  const currentIndex = STAGES.indexOf(currentStatus);

  return (
    <div className="py-4">
      <div className="flex items-center justify-between relative">
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-slate-200 -z-10" />
        {currentIndex >= 0 && (
          <div 
            className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-brand-500 -z-10 transition-all duration-500" 
            style={{ width: `${(currentIndex / (STAGES.length - 1)) * 100}%` }}
          />
        )}
        
        {STAGES.map((stage, index) => {
          const isActive = index <= currentIndex;
          const isCurrent = index === currentIndex;
          
          return (
            <div key={stage} className="flex flex-col items-center gap-2">
              <div className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors",
                isCurrent ? "bg-brand-600 text-white ring-4 ring-brand-100" :
                isActive ? "bg-brand-500 text-white" : "bg-slate-200 text-slate-500"
              )}>
                {index + 1}
              </div>
              <span className={cn(
                "text-xs font-medium max-w-[80px] text-center",
                isCurrent ? "text-brand-900" :
                isActive ? "text-brand-700" : "text-slate-500"
              )}>
                {stage}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
