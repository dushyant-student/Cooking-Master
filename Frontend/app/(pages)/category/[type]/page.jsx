import RecipeNotAvailable from '@/components/AlgoliyaNotFound';
import SectionGrid from '@/components/SectionGrid.js';
import { getFillterRecipes } from '@/services/serverService';
import React from 'react';



const categorySEO = {
  veg: {
    title: 'Vegetarian Recipes',
    description: 'Explore delicious vegetarian recipes and healthy homemade meals.',
  },
  nonveg: {
    title: 'Non Vegetarian Recipes',
    description: 'Discover delicious chicken, meat and other non vegetarian recipes.',
  },
  dessert: {
    title: 'Dessert Recipes',
    description: 'Explore delicious homemade desserts and sweet recipes.',
  },
};




export async function generateMetadata({ params }) {
  const { type } = await params;

  const category = categorySEO[type?.toLowerCase()];

  if (!category) {
    return {
      title: 'Recipes | Cooking Master',
      robots: {
        index: false,
        follow: false,
      },
    };
  }


  return {
    title: category.title,
    description: category.description,

    alternates: { canonical: `/category/${encodeURIComponent(type.toLowerCase())}` },

    openGraph: {
      title: category.title,
      description: category.description,
      type: 'website',
    },
  };
}

export default async function Page({ params }) {
  try {
    const { type } = await params;
    const filterRecipe = await getFillterRecipes(type);

    const data = filterRecipe?.data;

    if (!data || data.length === 0) {
      return <RecipeNotAvailable />;
    }

    return (
      <div className="pt-35">
        <SectionGrid filterRecipe={data} />
      </div>
    );
  } catch (err) {
    console.log('filter Recipe Err:-', err);

    return <RecipeNotAvailable />;
  }
}