"use client";

import React, { useRef } from "react";
import { Button } from "@/components/ui/button";

type Course = { name: string; emoji: string };
const COURSES: Course[] = [
  { name: "Astronomy", emoji: "🔭" },
  { name: "Algebra", emoji: "➗" },
  { name: "Geometry", emoji: "📐" },
  { name: "Biology", emoji: "🧬" },
  { name: "Physics", emoji: "⚛️" },
  { name: "Chemistry", emoji: "🧪" },
  { name: "Business Studies", emoji: "💼" },
  { name: "General Knowledge", emoji: "🌐" },
];

export const Courses = () => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const VISIBLE = 5;
  const totalPages = Math.ceil(COURSES.length / VISIBLE);

  const scrollToPage = (pageIndex: number) => {
    const container = scrollerRef.current;
    if (!container) return;
    const pageWidth = container.clientWidth;
    const target = pageIndex * pageWidth;
    container.scrollTo({ left: target, behavior: "smooth" });
  };

  const handlePrev = () => {
    const container = scrollerRef.current;
    if (!container) return;
    const pageWidth = container.clientWidth;
    const currentPage = Math.round(container.scrollLeft / pageWidth);
    const prev = Math.max(0, currentPage - 1);
    scrollToPage(prev);
  };

  const handleNext = () => {
    const container = scrollerRef.current;
    if (!container) return;
    const pageWidth = container.clientWidth;
    const currentPage = Math.round(container.scrollLeft / pageWidth);
    const next = Math.min(totalPages - 1, currentPage + 1);
    scrollToPage(next);
  };

  return (
    <footer className="hidden lg:block h-20 border-slate-200 p-2 w-full border-t-2">
      <div className="w-full h-full flex items-center lg:max-w-screen-lg mx-auto justify-between">
        {/* Prev button */}
        <Button onClick={handlePrev} variant="outline" className="flex-shrink-0">
          ‹
        </Button>

        {/* Scrollable flags */}
        <div
          ref={scrollerRef}
          className="overflow-hidden flex-1"
          style={{ minWidth: 0 }}
        >
          <div className="flex" style={{ willChange: "transform" }}>
            {COURSES.map((course, idx) => (
              <div
                key={course.name + idx}
                className="flex-shrink-0 flex items-center justify-center"
                style={{ flex: "0 0 20%" }} // exactly 5 items per page
              >
                <div className="px-4 py-3 rounded-md flex flex-col items-center justify-center hover:bg-gray-100">
                  <span className="text-2xl" aria-hidden>{course.emoji}</span>
                  <span className="text-sm font-medium mt-1">{course.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next button */}
        <Button onClick={handleNext} variant="outline" className="flex-shrink-0">
          ›
        </Button>
      </div>
    </footer>
  );
};

export default Courses;