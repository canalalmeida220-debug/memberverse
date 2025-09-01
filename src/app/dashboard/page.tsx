import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  return (
    <div className="flex flex-1 items-center justify-center rounded-lg border border-dashed shadow-sm bg-background/50">
      <div className="flex flex-col items-center gap-2 text-center p-4">
        <h2 className="text-3xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
          Bem-vindo ao MemberVerse!
        </h2>
        <p className="text-muted-foreground max-w-md">
          Esta é a sua área de membros. A estrutura inicial está pronta. Em breve, os módulos de conteúdo aparecerão aqui para você iniciar sua jornada.
        </p>
        <Button className="mt-4 font-semibold">Explorar Módulos (em breve)</Button>
      </div>
    </div>
  );
}
