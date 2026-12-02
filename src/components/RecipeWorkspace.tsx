import React, { useState } from 'react';
import CookModeToggle from './CookModeToggle';

interface RecipeWorkspaceProps {
  title: string;
  category: string;
  prepTime: string;
  cookTime: string;
  baseServings: number;
  tags: string[];
  equipment?: string[];
  pairing?: string;
  ingredients: string[];
  instructions: string[];
}

const MULTIPLIERS = [0.5, 1, 2, 3];

function scaleIngredient(text: string, multiplier: number): string {
  if (multiplier === 1) return text;
  // Matches leading integer, decimal, or simple fraction (e.g. "2", "0.33", "1/2")
  return text.replace(/^(\d+\/\d+|\d+(?:\.\d+)?)\b/, (match) => {
    let val: number;
    if (match.includes('/')) {
      const [num, den] = match.split('/').map(Number);
      val = num / den;
    } else {
      val = parseFloat(match);
    }
    const scaled = Math.round(val * multiplier * 100) / 100;
    return String(scaled);
  });
}

export default function RecipeWorkspace({
  title,
  category,
  prepTime,
  cookTime,
  baseServings,
  equipment,
  pairing,
  ingredients,
  instructions,
}: RecipeWorkspaceProps) {
  const [multiplier, setMultiplier] = useState(1);
  const [checked, setChecked] = useState<Record<number, boolean>>({});

  const toggleChecked = (idx: number) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <article className="space-y-8">
      {/* Header & Top Metadata Bar */}
      <header className="space-y-4 border-b border-stone-200 pb-6">
        <div className="space-y-1">
          <p className="text-xs font-medium uppercase tracking-widest text-stone-400">
            {category}
          </p>
          <h1 className="text-3xl font-semibold tracking-tight text-stone-900">
            {title}
          </h1>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-6 text-sm text-stone-600">
            <div>
              <span className="text-stone-400">Prep:</span> {prepTime}
            </div>
            <div>
              <span className="text-stone-400">Cook:</span> {cookTime}
            </div>
            <div>
              <span className="text-stone-400">Yield:</span>{' '}
              {Math.round(baseServings * multiplier * 10) / 10} servings
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Batch Scaler */}
            <div className="inline-flex rounded-md border border-stone-300 bg-white p-0.5">
              {MULTIPLIERS.map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setMultiplier(m)}
                  className={`rounded px-2.5 py-1 text-xs font-medium transition-colors ${
                    multiplier === m
                      ? 'bg-stone-900 text-white'
                      : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  {m}x
                </button>
              ))}
            </div>

            <CookModeToggle />
          </div>
        </div>

        {(equipment?.length || pairing) && (
          <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2 text-xs text-stone-500">
            {equipment && equipment.length > 0 && (
              <span>
                <strong className="font-medium text-stone-700">Equipment:</strong>{' '}
                {equipment.join(', ')}
              </span>
            )}
            {pairing && (
              <span>
                <strong className="font-medium text-stone-700">Pairing:</strong>{' '}
                {pairing}
              </span>
            )}
          </div>
        )}
      </header>

      {/* Split Layout: Pinned Ingredients Left, Instructions Right */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
        <aside className="md:col-span-5">
          <div className="rounded-lg border border-stone-200 bg-white p-5 md:sticky md:top-6">
            <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-stone-900">
              Ingredients
            </h2>
            <ul className="space-y-3">
              {ingredients.map((item, idx) => {
                const isDone = !!checked[idx];
                return (
                  <li key={idx}>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleChecked(idx)}
                        className="mt-1 h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                      />
                      <span
                        className={
                          isDone ? 'text-stone-400 line-through' : 'text-stone-800'
                        }
                      >
                        {scaleIngredient(item, multiplier)}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        <section className="space-y-6 md:col-span-7">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-stone-900">
            Instructions
          </h2>
          <ol className="space-y-5">
            {instructions.map((step, idx) => (
              <li key={idx} className="flex gap-4 text-base leading-relaxed text-stone-800">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-stone-300 text-xs font-medium text-stone-600">
                  {idx + 1}
                </span>
                <p
                  dangerouslySetInnerHTML={{
                    __html: step.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>'),
                  }}
                />
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}