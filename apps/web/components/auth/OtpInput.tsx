// components/auth/OtpInput.tsx
"use client";

import React, { useRef, useState, useEffect } from "react";

interface OtpInputProps {
  length?: number;
  onComplete: (otp: string) => void;
  disabled?: boolean;
}

export default function OtpInput({ length = 6, onComplete, disabled }: OtpInputProps) {
  const [otp, setOtp] = useState<string[]>(new Array(length).fill(""));
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleChange = (value: string, index: number) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Move to next field
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }

    // Trigger completion
    if (newOtp.join("").length === length) {
      onComplete(newOtp.join(""));
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const data = e.clipboardData.getData("text").slice(0, length);
    if (!/^\d+$/.test(data)) return;

    const newOtp = data.split("");
    setOtp([...newOtp, ...new Array(length - newOtp.length).fill("")]);
    
    if (data.length === length) {
      onComplete(data);
    }
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center" onPaste={handlePaste}>
      {otp.map((digit, i) => (
        <input
          key={i}
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          maxLength={1}
          value={digit}
          disabled={disabled}
          ref={(el) => { inputRefs.current[i] = el; }}
          onChange={(e) => handleChange(e.target.value, i)}
          onKeyDown={(e) => handleKeyDown(e, i)}
          className="w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-serif font-bold 
                     bg-white border-2 border-[#E8E2D9] rounded-2xl text-[#2C362B]
                     focus:border-[#7C9070] focus:ring-4 focus:ring-[#7C9070]/10 
                     outline-none transition-all duration-200 
                     disabled:opacity-50 disabled:bg-[#F3F0EA]"
        />
      ))}
    </div>
  );
}