import React from 'react';

export default function Loader() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {Array.from({ length: 8 }).map((_, idx) => (
        <div 
          key={idx} 
          className="bg-white border border-slate-200/80 rounded-2xl p-4 shadow-sm animate-pulse flex flex-col justify-between"
        >
          <div>
            <div className="w-full aspect-square bg-slate-200 rounded-xl mb-4" />
            <div className="h-4 bg-slate-200 rounded w-3/4 mb-2" />
            <div className="h-3 bg-slate-200 rounded w-1/2 mb-4" />
          </div>
          <div className="flex justify-between items-center pt-3 border-t border-slate-100">
            <div className="h-5 bg-slate-200 rounded w-1/3" />
            <div className="h-8 bg-slate-200 rounded-xl w-1/3" />
          </div>
        </div>
      ))}
    </div>
  );
}
