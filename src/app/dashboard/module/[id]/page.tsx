import { notFound } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

// Simulating the data structure from the dashboard page
const modules = [
  {
    id: 1,
    title: "Módulo 1: Instalando Ferramentas",
    lessons: [
      { id: 1, title: "Aula 1 - Como criar conta em corretoras", videoId: "9Q0ECWUNSak" },
      { id: 2, title: "Aula 2 - Como fazer depósito nas corretoras", videoId: "9Q0ECWUNSak" },
      { id: 3, title: "Aula 3 - Como acessar o bot", videoId: "9Q0ECWUNSak" },
    ]
  },
  { id: 2, title: "Módulo 2: Como usar o BOT", lessons: [] },
  { id: 3, title: "Módulo 3: Como aumentar seus lucros", lessons: [] },
];

export default function ModulePage({ params }: { params: { id: string } }) {
  const moduleId = parseInt(params.id, 10);
  const module = modules.find(m => m.id === moduleId);

  if (!module) {
    notFound();
  }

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

      <div className="space-y-6">
        {module.lessons.map((lesson, index) => (
          <Card key={lesson.id} className="overflow-hidden border-border/50 bg-card/80 backdrop-blur-lg">
            <CardHeader>
              <CardTitle className="text-xl">{`${index + 1}. ${lesson.title}`}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="aspect-video overflow-hidden rounded-lg">
                <iframe
                  src={`https://www.youtube.com/embed/${lesson.videoId}`}
                  title={lesson.title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                ></iframe>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
