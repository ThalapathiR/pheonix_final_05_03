import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export interface Exercise {
    id: string;
    name: string;
    bodyPart: string;
    equipment: string;
    target: string;
    instructions: string[];
    secondaryMuscles: string[];
    gifUrl: string;
}

interface ExerciseCardProps {
    exercise: Exercise;
}

export const ExerciseCard = ({ exercise }: ExerciseCardProps) => {
    return (
        <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300">
            <div className="relative aspect-square w-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
                <img
                    src={exercise.gifUrl}
                    alt={exercise.name}
                    className="object-cover w-full h-full mix-blend-multiply dark:mix-blend-normal"
                    loading="lazy"
                />
            </div>
            <CardHeader className="p-4 bg-background">
                <CardTitle className="text-lg capitalize font-bold leading-tight mb-2">
                    {exercise.name}
                </CardTitle>
                <div className="flex flex-wrap gap-2">
                    <Badge variant="secondary" className="capitalize">
                        {exercise.target}
                    </Badge>
                    <Badge variant="outline" className="capitalize">
                        {exercise.equipment}
                    </Badge>
                </div>
            </CardHeader>
            <CardContent className="p-4 pt-0">
                <div className="text-sm text-muted-foreground line-clamp-3">
                    {exercise.instructions[0]}
                </div>
            </CardContent>
        </Card>
    );
};

