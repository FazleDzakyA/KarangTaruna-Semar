import React from "react";

export default function PublicLoading() {
  return (
    <div className="min-h-[70vh] bg-parchment pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1280px] space-y-8 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-forest/15" />
        <div className="h-5 w-96 max-w-full rounded-lg bg-forest/10" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-64 rounded-2xl bg-warm-white border border-gold/25"
            />
          ))}
        </div>
      </div>
    </div>
  );
}
