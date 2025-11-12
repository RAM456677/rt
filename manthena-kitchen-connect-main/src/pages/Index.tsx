import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, ChefHat, Heart, Users } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import RecipeCard from "@/components/RecipeCard";
import AIChatbot from "@/components/AIChatbot";
import { supabase } from "@/integrations/supabase/client";
import heroImage from "@/assets/hero-image.jpg";

const Index = () => {
  const [featuredRecipes, setFeaturedRecipes] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetchFeaturedRecipes();
    fetchCategories();
  }, []);

  const fetchFeaturedRecipes = async () => {
    const { data, error } = await supabase
      .from('recipes')
      .select(`
        *,
        categories (name)
      `)
      .eq('status', 'approved')
      .eq('is_featured', true)
      .limit(6);

    if (data) {
      setFeaturedRecipes(data);
    }
  };

  const fetchCategories = async () => {
    const { data } = await supabase
      .from('categories')
      .select('*')
      .limit(7);

    if (data) {
      setCategories(data);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 to-background/75" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10 animate-fade-in">
          <div className="max-w-2xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Discover{" "}
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                Natural Cooking
              </span>
              <br />
              the Manthena Way
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              Explore healthy, natural recipes inspired by Dr. Manthena's philosophy.
              Join our community of health-conscious food lovers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/recipes">
                <Button size="lg" className="gradient-primary w-full sm:w-auto">
                  <Search className="mr-2 h-5 w-5" />
                  Explore Recipes
                </Button>
              </Link>
              <Link to="/auth">
                <Button size="lg" variant="outline" className="w-full sm:w-auto border-primary/50 hover:bg-primary/10">
                  Join Community
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 border-y border-border bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center animate-slide-up">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <ChefHat className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">500+</h3>
              <p className="text-muted-foreground">Natural Recipes</p>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Users className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">10K+</h3>
              <p className="text-muted-foreground">Community Members</p>
            </div>
            <div className="text-center animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                <Heart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-3xl font-bold mb-2">100%</h3>
              <p className="text-muted-foreground">Natural & Healthy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-8 text-center">Browse by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/recipes?category=${category.id}`}
                className="group"
              >
                <div className="p-6 rounded-lg border border-border hover:border-primary/50 transition-all hover:shadow-md text-center bg-card">
                  <div className="text-4xl mb-2">{category.icon}</div>
                  <p className="font-medium group-hover:text-primary transition-colors">
                    {category.name}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recipes */}
      <section className="py-16 gradient-soft">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Recipes</h2>
            <Link to="/recipes">
              <Button variant="outline">View All</Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                id={recipe.id}
                name={recipe.name}
                description={recipe.description}
                thumbnailUrl={recipe.thumbnail_url}
                category={recipe.categories?.name || ''}
                prepTime={recipe.prep_time}
                servings={recipe.servings}
                views={recipe.views}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">The Manthena Philosophy</h2>
            <p className="text-lg text-muted-foreground mb-6">
              Dr. Manthena's approach to cooking emphasizes natural, wholesome ingredients
              that nourish both body and soul. Our recipes are designed to help you embrace
              a healthier lifestyle through the power of natural cooking.
            </p>
            <Link to="/about">
              <Button variant="outline" size="lg">Learn More</Button>
            </Link>
          </div>
        </div>
      </section>

      <AIChatbot />
    </div>
  );
};

export default Index;
