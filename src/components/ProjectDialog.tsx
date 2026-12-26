import { X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import type { ProjectItem } from '../data/voltgrid';
import { Button } from './ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from './ui/dialog';
import { ArrowRightIcon } from './ui/BrandMark';

interface ProjectDialogProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDialog({ project, onClose }: ProjectDialogProps) {
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (project) previousFocusRef.current = document.activeElement as HTMLElement;
  }, [project]);

  const handleClose = () => {
    onClose();
    previousFocusRef.current?.focus();
  };

  return (
    <Dialog
      open={project !== null}
      onOpenChange={(open) => {
        if (!open) handleClose();
      }}
    >
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100dvh-2rem)] w-full max-w-3xl overflow-auto rounded-2xl border border-slate-200 bg-white p-0 text-ink shadow-xl sm:max-w-3xl"
      >
        <Button
          variant="ghost"
          type="button"
          aria-label="Закрити вікно проєкту"
          onClick={handleClose}
          className="absolute right-4 top-4 z-10 grid size-10 cursor-pointer place-items-center rounded-xl bg-white/95 border border-slate-200 text-ink hover:bg-white focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
        >
          <X aria-hidden="true" className="size-5" />
        </Button>
        {project && (
          <div>
            <img
              alt={project.title}
              src={project.image}
              className="block h-72 w-full object-cover sm:h-96"
            />
            <div className="p-6 sm:p-8">
              <DialogTitle className="mb-3 text-2xl font-semibold leading-tight tracking-tight text-ink sm:text-3xl">
                {project.title}
              </DialogTitle>
              <DialogDescription className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                {project.description}
              </DialogDescription>
              <Link
                to="/contact"
                onClick={handleClose}
                className="inline-flex h-12 items-center gap-2.5 whitespace-nowrap rounded-xl bg-brand hover:bg-brand-hover px-5 text-sm font-semibold text-white no-underline transition-colors focus-visible:outline-2 focus-visible:outline-brand focus-visible:outline-offset-2"
              >
                Обговорити схожий проєкт
                <ArrowRightIcon className="size-4" />
              </Link>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
