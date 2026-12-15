/** Re-mounts on every navigation, so the CSS entrance animation replays: a soft fade/slide between pages. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="page-in">{children}</div>;
}
