import { FadeIn } from './FadeIn';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: 'left' | 'center';
}

export function SectionHeading({ title, subtitle, alignment = 'center' }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${alignment === 'center' ? 'text-center' : 'text-left'}`}>
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className={`text-lg text-gray-600 max-w-2xl ${alignment === 'center' ? 'mx-auto' : ''}`}>
            {subtitle}
          </p>
        )}
      </FadeIn>
    </div>
  );
}
