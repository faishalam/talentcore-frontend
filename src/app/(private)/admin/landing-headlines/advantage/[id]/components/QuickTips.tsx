'use client';

import {
  Lightbulb,
  Tag,
  Type,
  MessageSquare,
  ListChecks,
  CheckCircle2,
  ArrowRight,
  Globe,
} from 'lucide-react';

const STEPS = [
  {
    icon: <Tag size={14} />,
    title: 'Label',
    desc: 'Short badge text above the title',
    color: 'text-ignite-primary',
    borderColor: 'border-ignite-primary/20',
  },
  {
    icon: <Type size={14} />,
    title: 'Title',
    desc: 'Main section heading',
    color: 'text-ignite-secondary',
    borderColor: 'border-ignite-secondary/20',
  },
  {
    icon: <MessageSquare size={14} />,
    title: 'Description',
    desc: 'Short supporting paragraph',
    color: 'text-emerald-500',
    borderColor: 'border-emerald-500/20',
  },
  {
    icon: <ListChecks size={14} />,
    title: 'Items',
    desc: 'Add feature items after saving',
    color: 'text-ignite-accent',
    borderColor: 'border-ignite-accent/20',
  },
  {
    icon: <CheckCircle2 size={14} />,
    title: 'Submit',
    desc: 'Review and save',
    color: 'text-ignite-primary',
    borderColor: 'border-ignite-primary/20',
  },
];

const TIPS = [
  'Fill at least one locale per field — others are optional',
  'Use lucide icon names for items (e.g. trophy, users)',
  'Keep label short (1-3 words) for visual balance',
  'Items can be added inline after creating the section',
];

export default function QuickTips() {
  return (
    <div className="space-y-4 sticky top-6">
      <div className="relative bg-ignite-800 border border-ignite-700 p-4">
        <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-ignite-primary/10" />
        <div className="flex items-center gap-2 mb-4">
          <Lightbulb size={14} className="text-ignite-primary" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-primary">
            Flow Pengisian
          </span>
        </div>
        <div className="space-y-1">
          {STEPS.map((step, i) => (
            <div key={i}>
              <div
                className={`flex items-center gap-3 p-2.5 border ${step.borderColor} bg-ignite-900/30`}
              >
                <div className={`flex-shrink-0 ${step.color}`}>{step.icon}</div>
                <div className="min-w-0">
                  <p className={`text-[10px] font-black uppercase tracking-widest ${step.color}`}>
                    {step.title}
                  </p>
                  <p className="text-[10px] text-slate-500 leading-snug truncate">{step.desc}</p>
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className="flex justify-center py-0.5">
                  <ArrowRight size={10} className="text-ignite-700 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="relative bg-ignite-800 border border-ignite-700 p-4">
        <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-ignite-secondary/10" />
        <div className="flex items-center gap-2 mb-3">
          <Globe size={14} className="text-ignite-secondary" />
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-ignite-secondary">
            Tips
          </span>
        </div>
        <ul className="space-y-2">
          {TIPS.map((tip, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-ignite-primary mt-0.5 text-[8px]">&#9670;</span>
              <span className="text-[10px] text-slate-400 leading-relaxed">{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
