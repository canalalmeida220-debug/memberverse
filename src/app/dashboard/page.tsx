import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const modules = [
  {
    id: 1,
    title: "Módulo 1: Instalando Ferramentas",
    comingSoon: false,
    coverUrl: "https://i.imgur.com/FiG4nES.png",
    coverHint: "tools setup",
    lessons: [
      { id: 1, title: "Aula 1 - Como criar conta em corretoras", videoId: "9Q0ECWUNSak" },
      { id: 2, title: "Aula 2 - Como fazer depósito nas corretoras", videoId: "9Q0ECWUNSak" },
      { id: 3, title: "Aula 3 - Como acessar o bot", videoId: "9Q0ECWUNSak" },
    ]
  },
  {
    id: 2,
    title: "Módulo 2: Como usar o BOT",
    comingSoon: false,
    coverUrl: "https://i.imgur.com/KgqdNao.png",
    coverHint: "robot automation",
    lessons: [
      { id: 1, title: "Aula 1 - Como acessar o BOT", videoId: "9Q0ECWUNSak" },
      { id: 2, title: "Aula 2 - Estratégia para maximizar lucros", videoId: "9Q0ECWUNSak" },
    ]
  },
  {
    id: 3,
    title: "Módulo 3: Como aumentar seus lucros",
    comingSoon: false,
    coverUrl: "https://i.imgur.com/k1B5MMh.png",
    coverHint: "financial growth",
    lessons: [
      { id: 1, title: "Aula 1 - Se torne nosso sócio", videoId: "9Q0ECWUNSak" }
    ]
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary">
          Bem-vindo ao Sniper Club!
        </h1>
        <p className="text-muted-foreground max-w-2xl mx-auto md:mx-0">
          Sua jornada para o sucesso começa agora. Explore os módulos abaixo para começar.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {modules.map((module) => (
          <Card key={module.id} className="flex flex-col overflow-hidden border-border/50 bg-card/80 backdrop-blur-lg transform hover:-translate-y-1 transition-transform duration-300">
            <CardHeader className="p-0">
              <div className="relative aspect-video">
                <Image
                  src={module.coverUrl}
                  alt={`Capa do ${module.title}`}
                  fill
                  className="object-cover"
                  data-ai-hint={module.coverHint}
                />
              </div>
            </CardHeader>
            <CardContent className="flex-grow p-4">
               <CardTitle className="text-lg leading-tight">{module.title}</CardTitle>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button asChild className="w-full font-semibold" disabled={module.comingSoon}>
                <Link href={!module.comingSoon ? `/dashboard/module/${module.id}` : '#'}>
                  {module.comingSoon ? <Lock className="mr-2 h-4 w-4" /> : null}
                  {module.comingSoon ? "Em breve" : "Acessar Módulo"}
                  {!module.comingSoon && <ArrowRight className="ml-2 h-4 w-4" />}
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
