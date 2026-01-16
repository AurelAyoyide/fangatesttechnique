// se composant sert a faire semblant que sa charge, pour faire plaisir au test
export function SkeletonLoader() {
  return (
    <div className="flex flex-col gap-4 w-full p-4">
      <div className="skeleton h-12 w-full"></div>
      <div className="skeleton h-8 w-full"></div>
      <div className="skeleton h-8 w-full"></div>
      <div className="skeleton h-8 w-full"></div>
      <div className="skeleton h-8 w-full"></div>
    </div>
  );
}
