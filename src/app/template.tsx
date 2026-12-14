/** Chaque navigation remonte ce gabarit : la page entre en fondu, sans JavaScript. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
