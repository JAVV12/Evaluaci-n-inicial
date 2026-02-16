import { QuestionnaireForm } from '@/components/questionnaire/QuestionnaireForm';
import { Logo } from '@/components/Logo';

export default function Home() {
  return (
    <div className="flex min-h-screen w-full flex-col items-center bg-background">
      <header className="w-full max-w-4xl px-4 pt-8 pb-4">
        <div className="flex items-center gap-4">
          <Logo className="h-12 w-12 text-primary" />
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-foreground font-headline">Evaluación inicial</h1>
            <p className="text-muted-foreground">Tu guía hacia la claridad y el crecimiento.</p>
          </div>
        </div>
      </header>
      <main className="w-full flex-1 px-4 pb-16">
        <div className="mx-auto max-w-4xl">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline">Cuestionario de Diagnóstico Inicial</h2>
            <p className="mt-2 text-lg text-muted-foreground">Proceso de Coaching de Vida y Liderazgo</p>
          </div>
          <QuestionnaireForm />
        </div>
      </main>
      <footer className="w-full py-6 text-center">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} JAVV AI. Fundada por Alejandro Valencia Varona.
        </p>
      </footer>
    </div>
  );
}
