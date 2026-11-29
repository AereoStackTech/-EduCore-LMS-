'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { BookOpen } from 'lucide-react';

interface CourseImageProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function CourseImage({ src, alt, priority = false, className = '' }: CourseImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-slate-50 to-emerald-50 p-6 text-center dark:from-slate-900 dark:via-slate-900 dark:to-indigo-950/60 ${className}`}
      >
        <BookOpen className="mb-3 h-8 w-8 text-indigo-600 dark:text-indigo-400" />
        <span className="max-w-[20ch] text-xs font-medium text-slate-600 dark:text-slate-300">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
