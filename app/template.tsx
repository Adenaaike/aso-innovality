// Page transition: every page fades and rises in as it opens (switched off for reduced motion in globals.css)
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
