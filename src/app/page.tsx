import { Quiz } from '@/components/quiz';

export default function Home() {
  return (
    <div className="flex flex-col items-center min-h-screen bg-background py-8 px-4 sm:py-12">
      <header className="mb-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          TNPSC Prep Quiz
        </h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Test your knowledge and get ready for the exam.
        </p>
      </header>
      <main className="w-full max-w-2xl">
        <Quiz />
      </main>
      <footer className="text-center mt-8 text-sm text-muted-foreground">
        <p>Built for TNPSC aspirants. Good luck!</p>
      </footer>
    </div>
  );
}
