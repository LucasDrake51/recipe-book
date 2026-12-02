import React, { useState, useMemo } from 'react';

interface RecipeSummary {
  slug: string;
  title: string;
  category: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  tags: string[];
  ingredientsText: string;
}

const CATEGORIES = ['All', 'Dinner', 'Drinks', 'Sides', 'Baking'];

export default function RecipeCatalog({ recipes }: { recipes: RecipeSummary[] }) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return recipes.filter((r) => {
      const matchesCategory =
        selectedCategory === 'All' || r.category === selectedCategory;
      const matchesSearch =
        !q ||
        r.title.toLowerCase().includes(q) ||
        r.tags.some((t) => t.toLowerCase().includes(q)) ||
        r.ingredientsText.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [recipes, query, selectedCategory]);

  return (
    <div className="space-y-8">
      {/* Minimalist Search & Category Dropdown Bar */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search recipes, ingredients, or tags..."
            className="w-full rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-stone-900 focus:outline-none"
          />
        </div>

        <select
          aria-label="Filter by category"
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="rounded-md border border-stone-300 bg-white px-3.5 py-2.5 text-sm font-medium text-stone-800 focus:border-stone-900 focus:outline-none sm:w-44"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'All' ? 'All Categories' : cat}
            </option>
          ))}
        </select>
      </div>

      {/* Minimalist Recipe List */}
      {filtered.length === 0 ? (
        <p className="py-12 text-center text-sm text-stone-500">
          No recipes match your current filter.
        </p>
      ) : (
        <ul className="divide-y divide-stone-200 border-y border-stone-200 bg-white">
          {filtered.map((recipe) => (
            <li key={recipe.slug}>
              <a
                href={`/recipes/${recipe.slug}`}
                className="flex flex-col justify-between gap-2 px-4 py-4 transition-colors hover:bg-stone-50 sm:flex-row sm:items-center"
              >
                <div>
                  <h2 className="font-medium text-stone-900">{recipe.title}</h2>
                  <p className="mt-0.5 text-xs text-stone-500">
                    {recipe.category} &middot; Prep {recipe.prepTime} &middot; Cook{' '}
                    {recipe.cookTime}
                  </p>
                </div>

                {recipe.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {recipe.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded bg-stone-100 px-2 py-0.5 text-xs text-stone-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}