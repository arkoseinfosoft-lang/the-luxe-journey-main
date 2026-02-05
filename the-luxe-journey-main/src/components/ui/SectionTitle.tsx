import { useScrollReveal } from '@/hooks/useScrollReveal';

interface SectionTitleProps {
  subtitle: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
}

export const SectionTitle = ({ 
  subtitle, 
  title, 
  description, 
  align = 'center' 
}: SectionTitleProps) => {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <div 
      ref={ref}
      className={`max-w-3xl ${align === 'center' ? 'mx-auto text-center' : ''}`}
    >
      <span className="section-subtitle text-primary">{subtitle}</span>
      <h2 className="section-title mt-4">{title}</h2>
      {description && (
        <p className="mt-6 text-muted-foreground text-lg leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
};
