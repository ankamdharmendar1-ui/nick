"use client";

import React, { useState } from "react";
import Link from "next/link";

const HINGLISH_NAMES = [
  "꧁KING꧂",
  "亗RAAJ亗",
  "★SHIVAM★",
  "『KILLER』",
  "⚡RAJA FF⚡",
  "꧁ARJUN꧂",
  "亗BADBOY亗",
  "★VIRAT★",
  "『DEVIL』",
  "꧁ROHAN꧂",
  "亗LEGEND亗",
  "★SHADOW★",
];

export const HinglishFreeFireSection: React.FC<{ onCopySuccess?: (text: string) => void }> = ({
  onCopySuccess,
}) => {
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = (name: string) => {
    navigator.clipboard.writeText(name);
    setCopied(name);
    if (onCopySuccess) onCopySuccess(name);
    setTimeout(() => setCopied((prev) => (prev === name ? null : prev)), 2000);
  };

  return (
    <section className="bg-white rounded-[3px] border border-[#d2d6de] border-t-[3px] border-t-[#6b93c7] shadow-sm mt-4 p-4 sm:p-5 space-y-4">
      <div>
        <h2 className="text-[17px] font-semibold text-[#333] m-0">
          Free Fire ID Ka Naam — Stylish Names (Hinglish Guide)
        </h2>
        <p className="text-[13px] text-gray-600 mt-1.5 leading-relaxed m-0">
          Agar aap soch rahe hain ki <strong>free fire me acha name kya rakhe</strong> ya apna{" "}
          <strong>free fire id ka naam</strong> kaise stylish banayein, to neeche diye gaye ready-made
          names 1 click mein copy karke paste karein. Zyada style ke liye{" "}
          <Link href="/free-fire-guild-name" className="text-[#2c6da5] font-semibold hover:underline">
            Free Fire Guild Names
          </Link>{" "}
          ya{" "}
          <Link href="/ff-name-style" className="text-[#2c6da5] font-semibold hover:underline">
            FF Name Style
          </Link>{" "}
          dekhein.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
        {HINGLISH_NAMES.map((name) => {
          const isCopied = copied === name;
          return (
            <button
              key={name}
              onClick={() => handleCopy(name)}
              className={`flex items-center justify-between px-2.5 py-2 rounded border text-xs sm:text-[13px] cursor-pointer transition-colors ${
                isCopied
                  ? "bg-[#00a65a] text-white border-[#00a65a]"
                  : "bg-[#f8fafd] border-[#e5e7eb] text-[#222] hover:border-[#3c8dbc] hover:bg-[#eef5fc]"
              }`}
              title="Click to copy"
            >
              <span className="font-mono font-semibold truncate">{name}</span>
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded ml-1.5 shrink-0 ${
                  isCopied ? "bg-white text-[#00a65a]" : "bg-[#e8f4fd] text-[#2c6da5]"
                }`}
              >
                {isCopied ? "Copied!" : "Copy"}
              </span>
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 sm:grid-cols-2 text-[13px] text-gray-700 leading-relaxed">
        <div className="p-3 bg-[#f8fafd] border border-[#e5e7eb] rounded">
          <h3 className="font-bold text-[#354861] text-[13px] m-0 mb-1">
            Free Fire me acha name kya rakhe?
          </h3>
          <p className="m-0 text-xs text-gray-600">
            Chhota, clear aur yaad rehne wala <strong>free fire ka naam</strong> rakhein (12 characters ke
            andar) — jaise wings ꧁꧂, crown 亗, ya lightning ⚡ symbols ke sath.
          </p>
        </div>
        <div className="p-3 bg-[#f8fafd] border border-[#e5e7eb] rounded">
          <h3 className="font-bold text-[#354861] text-[13px] m-0 mb-1">
            Free Fire mein naam kaise change karein?
          </h3>
          <p className="m-0 text-xs text-gray-600">
            Upar se naam copy karein → Free Fire Profile kholein → Edit (pencil) icon dabayein → naya naam
            paste karein → Rename Card ya Diamonds se confirm karein.
          </p>
        </div>
      </div>
    </section>
  );
};
