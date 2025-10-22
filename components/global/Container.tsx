import { cn } from '@/lib/utils';

function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('px-2 text-sm mx-auto w-[90%] md:w-[70%]', className)}>
      {children}
    </div>
  );
}
export default Container;