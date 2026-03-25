"use client";
import { useState } from "react";
export default function ContactForm({ data }: { data: any }) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  if (!data) return null;
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6 max-w-2xl text-right" dir="rtl">
        {data.showtitle && (
          <h2 className="text-3xl font-black text-slate-900 mb-8 text-center">
            {data.title}
          </h2>
        )}
        <form className="space-y-6 bg-slate-50 p-8 rounded-3xl border border-slate-100 shadow-sm">
          {data.fields?.map((field: any) => (
            <div key={field.name} className="flex flex-col gap-2">
              <label className="font-bold text-slate-700 mr-2">
                {field.label} {field.isRequired && "*"}
              </label>
              {field.type === "textarea" ? (
                <textarea
                  name={field.name}
                  placeholder={field.placeholder}
                  className="p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none h-32"
                  required={field.isRequired}
                />
              ) : (
                <input
                  type={field.type || "text"}
                  name={field.name}
                  placeholder={field.placeholder}
                  className="p-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500 outline-none"
                  required={field.isRequired}
                />
              )}
              {field.helpText && (
                <span className="text-xs text-slate-400 mr-2">
                  {field.helpText}
                </span>
              )}
            </div>
          ))}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-black py-4 rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            {data.submitButtonText || "إرسال الرسالة"}
          </button>
        </form>
      </div>
    </section>
  );
}
