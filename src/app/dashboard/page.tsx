import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lock } from "lucide-react";
import Image from "next/image";

const modules = [
  {
    title: "Módulo 1: Introdução",
    comingSoon: false,
    coverUrl: "https://i.imgur.com/W3kzPal.png",
    coverHint: "introduction concept"
  },
  {
    title: "Módulo 2: Instalando Ferramentas",
    comingSoon: true,
    coverUrl: "https://i.imgur.com/FiG4nES.png",
    coverHint: "tools setup"
  },
  {
    title: "Módulo 3: Como usar o BOT",
    comingSoon: true,
    coverUrl: "https://i.imgur.com/KgqdNao.png",
    coverHint: "robot automation"
  },
  {
    title: "Módulo 4: Como aumentar seus lucros",
    comingSoon: true,
    coverUrl: "https://i.imgur.com/k1B5MMh.png",
    coverHint: "financial growth"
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
        {modules.map((module, index) => (
          <Card key={index} className="flex flex-col overflow-hidden border-border/50 bg-card/80 backdrop-blur-lg transform hover:-translate-y-1 transition-transform duration-300">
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
              <Button className="w-full font-semibold" disabled={module.comingSoon}>
                {module.comingSoon ? <Lock className="mr-2 h-4 w-4" /> : null}
                {module.comingSoon ? "Em breve" : "Acessar Módulo"}
                {!module.comingSoon && <ArrowRight className="ml-2 h-4 w-4" />}
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
