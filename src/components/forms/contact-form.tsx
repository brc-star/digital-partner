"use client";

import { useActionState, useState } from "react";
import { submitContact } from "@/app/contact/actions";

const initialState: {
  success: boolean;
  error: string | null;
  message: string | null;
  details: Record<string, string[]> | null;
} = {
  success: false,
  error: null,
  message: null,
  details: null,
};

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(
    submitContact as unknown as (
      state: typeof initialState,
      payload: FormData
    ) => Promise<typeof initialState>,
    initialState
  );
  const [enquiryType, setEnquiryType] = useState("NEW_PROJECT");

  if (state.success) {
    return (
      <div className="bg-green-50 border border-green-200 text-green-800 p-6 rounded-xl text-center">
        <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
        <p>{state.message}</p>
        <button 
          onClick={() => window.location.reload()} 
          className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
        >
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg">
          {state.error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-1">Full Name *</label>
          <input 
            type="text" 
            id="name" 
            name="name" 
            required 
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            placeholder="John Doe"
          />
        </div>
        
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">Email Address *</label>
          <input 
            type="email" 
            id="email" 
            name="email" 
            required 
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            placeholder="john@example.com"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
          <input 
            type="tel" 
            id="phone" 
            name="phone" 
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            placeholder="+91 99999 99999"
          />
        </div>
        
        <div>
          <label htmlFor="company" className="block text-sm font-medium text-slate-700 mb-1">Company</label>
          <input 
            type="text" 
            id="company" 
            name="company" 
            className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition"
            placeholder="Your Company"
          />
        </div>
      </div>

      <div>
        <label htmlFor="type" className="block text-sm font-medium text-slate-700 mb-1">Inquiry Type *</label>
        <select 
          id="type" 
          name="type" 
          required 
          value={enquiryType}
          onChange={(e) => setEnquiryType(e.target.value)}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-white"
        >
          <option value="NEW_PROJECT">New Project</option>
          <option value="PARTNERSHIP">Partnership</option>
          <option value="CAREER">Career</option>
          <option value="GENERAL">General Inquiry</option>
        </select>
      </div>

      {enquiryType === "NEW_PROJECT" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label htmlFor="serviceInterest" className="block text-sm font-medium text-slate-700 mb-1">Service Interest</label>
            <select 
              id="serviceInterest" 
              name="serviceInterest" 
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-white"
            >
              <option value="">Select a service...</option>
              <option value="Web Development">Web Development</option>
              <option value="App Development">App Development</option>
              <option value="Enterprise Solutions">Enterprise Solutions</option>
              <option value="Digital Consulting">Digital Consulting</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="budget" className="block text-sm font-medium text-slate-700 mb-1">Estimated Budget</label>
            <select 
              id="budget" 
              name="budget" 
              className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition bg-white"
            >
              <option value="">Select a range...</option>
              <option value="< ₹50k">Less than ₹50,000</option>
              <option value="₹50k - ₹2L">₹50,000 - ₹2,00,000</option>
              <option value="₹2L - ₹5L">₹2,00,000 - ₹5,00,000</option>
              <option value="> ₹5L">More than ₹5,00,000</option>
            </select>
          </div>
        </div>
      )}

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-1">Message *</label>
        <textarea 
          id="message" 
          name="message" 
          required 
          rows={5}
          className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition resize-none"
          placeholder="Tell us about your project or inquiry..."
        ></textarea>
      </div>

      <button 
        type="submit" 
        disabled={isPending}
        className="w-full py-4 bg-brand-900 text-white font-semibold rounded-lg hover:bg-brand-800 focus:ring-4 focus:ring-brand-200 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
      >
        {isPending ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Sending Message...
          </>
        ) : (
          "Send Message"
        )}
      </button>
    </form>
  );
}
