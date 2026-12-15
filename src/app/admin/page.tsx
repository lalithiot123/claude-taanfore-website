import type { Metadata } from 'next';
import { adminEnabled, isAuthed } from '@/lib/adminAuth';
import { githubConfigured, readCatalogue } from '@/lib/catalogueStore';
import AdminLogin from '@/components/admin/AdminLogin';
import AdminEditor from '@/components/admin/AdminEditor';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Admin',
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!adminEnabled()) {
    return (
      <section className="admin admin--narrow">
        <h1>Admin is not set up</h1>
        <p>
          Set the <code>ADMIN_PASSWORD</code> environment variable (at least 8 characters) in Hostinger, redeploy, then
          return to this page. See <code>docs/ADMIN.md</code>.
        </p>
      </section>
    );
  }
  if (!(await isAuthed())) return <AdminLogin />;

  let paintings;
  try {
    paintings = await readCatalogue();
  } catch (e) {
    console.error('[admin] load failed', e);
    return (
      <section className="admin admin--narrow">
        <h1>Could not load paintings</h1>
        <p>Check the GitHub settings (<code>GITHUB_TOKEN</code>, <code>GITHUB_REPO</code>, <code>GITHUB_BRANCH</code>).</p>
      </section>
    );
  }
  return <AdminEditor initial={paintings} savesToGitHub={githubConfigured()} />;
}
