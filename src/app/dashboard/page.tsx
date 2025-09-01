import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlayCircle, Download, Bot, TrendingUp, ArrowRight } from "lucide-react";

const modules = [
  {
    icon: <PlayCircle className="h-8 w-8 text-accent" />,
    title: "Módulo 1: Introdução",
    description: "Comece sua jornada aqui. Entenda os conceitos básicos e a estrutura do curso.",
    comingSoon: false,
  },
  {
    icon: <Download className="h-8 w-8 text-accent" />,
    title: "Módulo 2: Instalando Ferramentas",
    description: "Prepare seu ambiente com todas as ferramentas necessárias para o sucesso.",
    comingSoon: true,
  },
  {
    icon: <Bot className="h-8 w-8 text-accent" />,
    title: "Módulo 3: Como usar o BOT",
    description: "Aprenda a configurar e operar o bot para automatizar suas tarefas.",
    comingSoon: true,
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-accent" />,
    title: "Módulo 4: Como aumentar seus lucros",
    description: "Descubra estratégias avançadas para maximizar seus resultados financeiros.",
    comingSoon: true,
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

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
        {modules.map((module, index) => (
          <Card key={index} className="flex flex-col border-border/50 bg-card/80 backdrop-blur-lg transform hover:-translate-y-1 transition-transform duration-300">
            <CardHeader className="flex flex-row items-center gap-4">
              {module.icon}
              <div>
                <CardTitle className="text-lg">{module.title}</CardTitle>
                <CardDescription>{module.description}</CardDescription>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              {/* Conteúdo adicional pode ser inserido aqui no futuro */}
            </CardContent>
            <CardFooter>
              <Button className="w-full font-semibold" disabled={module.comingSoon}>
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
