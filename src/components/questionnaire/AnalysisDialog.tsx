"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AnalysisDialogProps {
  isOpen: boolean;
  onClose: () => void;
  analysis: string;
}

export function AnalysisDialog({ isOpen, onClose, analysis }: AnalysisDialogProps) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Análisis de Diagnóstico Inicial</DialogTitle>
          <DialogDescription>
            Este es un resumen generado por IA basado en tus respuestas. Te servirá como punto de partida en tu proceso de coaching.
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-96 w-full rounded-md border p-4">
            <div className="prose prose-sm max-w-none whitespace-pre-wrap">
                {analysis}
            </div>
        </ScrollArea>
        <DialogFooter>
          <Button onClick={onClose}>Cerrar</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
