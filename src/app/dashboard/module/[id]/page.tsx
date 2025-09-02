"use client";

import { useState } from 'react';
import { useParams, useRouter, notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { modules } from '@/lib/modules';

export default function ModulePage() {
  const params = useParams();
  const router = useRouter();
  
  const moduleId = parseInt(params.id as string, 10);
  const module = modules.find(m => m.id === moduleId);
  
  const [currentLessonIndex, setCurrentLessonIndex] = useState(0);

  if (isNaN(moduleId) || !module) {
    notFound();
  }

  const handleNext = () => {
    if (currentLessonIndex < module.lessons.length - 1) {
      setCurrentLessonIndex(currentLessonIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentLessonIndex > 0) {
      setCurrentLessonIndex(currentLessonIndex - 1);
    }
  };

  const currentLesson = module.lessons[currentLessonIndex];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-4">
        <Button asChild variant="outline" size="icon">
          <Link href="/dashboard">
            <ArrowLeft />
            <span className="sr-only">Voltar ao painel</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
          {module.title}
        </h1>
      </div>

      {currentLesson ? (
        <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-lg">
          <CardHeader>
            <CardTitle className="text-2xl">{currentLesson.title}</CardTitle>
            <CardDescription>
              Aula {currentLessonIndex + 1} de {module.lessons.length}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="aspect-video overflow-hidden rounded-lg mb-6">
              <iframe
                src={`https://www.youtube.com/embed/${currentLesson.videoId}`}
                title={currentLesson.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>

            {currentLesson.description && (
              <>
                <Separator className="mb-6" />
                <div className="prose prose-invert max-w-none text-muted-foreground">
                  <h3 className="text-lg font-semibold text-foreground mb-2">Descrição</h3>
                  <div dangerouslySetInnerHTML={{ __html: currentLesson.description }} />
                </div>
                <Separator className="mt-6 mb-6" />
              </>
            )}
            
            <div className="flex justify-between mt-4">
              <Button onClick={handlePrev} disabled={currentLessonIndex === 0}>
                <ChevronLeft className="mr-2 h-4 w-4" />
                Aula Anterior
              </Button>
              <Button onClick={handleNext} disabled={currentLessonIndex === module.lessons.length - 1}>
                Próxima Aula
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
         <Card className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-lg">
           <CardHeader>
             <CardTitle className="text-2xl">Módulo sem aulas</CardTitle>
           </CardHeader>
           <CardContent>
             <p className="text-muted-foreground">Este módulo ainda não possui aulas cadastradas.</p>
           </CardContent>
         </Card>
      )}
    </div>
  );
}
