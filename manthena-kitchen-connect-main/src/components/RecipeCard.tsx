import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Users, Eye, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { useToast } from "@/hooks/use-toast";
import { useState, useEffect } from "react";

interface RecipeCardProps {
  id: string;
  name: string;
  description: string;
  thumbnailUrl: string;
  category: string;
  prepTime?: number;
  servings?: number;
  views: number;
}

const RecipeCard = ({
  id,
  name,
  description,
  thumbnailUrl,
  category,
  prepTime,
  servings,
  views,
}: RecipeCardProps) => {
  const { toast } = useToast();
  const [isSaved, setIsSaved] = useState(false);
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      if (session?.user) {
        checkIfSaved(session.user.id);
      }
    });
  }, []);

  const checkIfSaved = async (userId: string) => {
    const { data } = await supabase
      .from('saved_recipes')
      .select('id')
      .eq('user_id', userId)
      .eq('recipe_id', id)
      .single();
    
    setIsSaved(!!data);
  };

  const handleSave = async (e: React.MouseEvent) => {
    e.preventDefault();
    
    if (!user) {
      toast({
        title: "Please log in",
        description: "You need to be logged in to save recipes",
        variant: "destructive",
      });
      return;
    }

    if (isSaved) {
      const { error } = await supabase
        .from('saved_recipes')
        .delete()
        .eq('user_id', user.id)
        .eq('recipe_id', id);

      if (error) {
        toast({
          title: "Error",
          description: "Failed to unsave recipe",
          variant: "destructive",
        });
      } else {
        setIsSaved(false);
        toast({
          title: "Recipe unsaved",
        });
      }
    } else {
      const { error } = await supabase
        .from('saved_recipes')
        .insert([{ user_id: user.id, recipe_id: id }]);

      if (error) {
        toast({
          title: "Error",
          description: "Failed to save recipe",
          variant: "destructive",
        });
      } else {
        setIsSaved(true);
        toast({
          title: "Recipe saved!",
        });
      }
    }
  };

  return (
    <Link to={`/recipe/${id}`}>
      <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/50">
        <div className="relative overflow-hidden aspect-video">
          <img
            src={thumbnailUrl}
            alt={name}
            className="object-cover w-full h-full group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2">
            <Button
              size="icon"
              variant="secondary"
              className="bg-background/80 backdrop-blur hover:bg-background"
              onClick={handleSave}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-primary text-primary' : ''}`} />
            </Button>
          </div>
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
            {category}
          </Badge>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
            {description}
          </p>
        </CardContent>
        <CardFooter className="px-4 pb-4 pt-0 flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-4">
            {prepTime && (
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{prepTime}m</span>
              </div>
            )}
            {servings && (
              <div className="flex items-center gap-1">
                <Users className="h-4 w-4" />
                <span>{servings}</span>
              </div>
            )}
          </div>
          <div className="flex items-center gap-1">
            <Eye className="h-4 w-4" />
            <span>{views}</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
};

export default RecipeCard;
