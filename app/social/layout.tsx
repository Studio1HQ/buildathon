/** Social post renders: hide the site's announcement bar so it never lands in a post. */
export default function SocialLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <style>{`.topbar { display: none !important; }`}</style>
      {children}
    </>
  );
}
