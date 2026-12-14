import { mirrorUrl, productRepoUrl } from './shared';

/** The setup program of the latest release. */
export type Release = {
  version: string;
  published: string;
  /** In bytes. */
  size: number;
  github: string;
  /** The same file on GitCode, or null until the release has been copied there. */
  mirror: string | null;
};

type GitHubRelease = {
  tag_name: string;
  draft: boolean;
  prerelease: boolean;
  published_at: string;
  assets: { name: string; size: number; browser_download_url: string }[];
};

/** How long an answer is kept, in seconds. GitHub answers 60 requests an hour without a token. */
const KEPT = 600;

/**
 * Reads the latest release from GitHub. The repository also releases the component tools, under tags of
 * their own, so the first release that is a version of AnimeLogon and carries its setup program is taken.
 *
 * Null when GitHub does not answer while the site is built; the page then links to the list of releases. Later
 * this throws instead, which makes Next.js go on serving the page it has.
 */
export async function latestRelease(): Promise<Release | null> {
  try {
    const answer = await fetch(`${productRepoUrl.replace('github.com', 'api.github.com/repos')}/releases?per_page=30`, {
      headers: { Accept: 'application/vnd.github+json' },
      next: { revalidate: KEPT },
      signal: AbortSignal.timeout(10_000),
    });
    if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
    for (const release of (await answer.json()) as GitHubRelease[]) {
      const version = /^v(\d+\.\d+\.\d+)$/.exec(release.tag_name)?.[1];
      const setup = release.assets.find((asset) => asset.name === `AnimeLogon-${version}-setup.exe`);
      if (!version || !setup || release.draft || release.prerelease) continue;
      const copy = `${mirrorUrl}/download/${release.tag_name}/${setup.name}`;
      return {
        version,
        published: release.published_at,
        size: setup.size,
        github: setup.browser_download_url,
        mirror: (await exists(copy)) ? copy : null,
      };
    }
    throw new Error('No release carries the setup program');
  } catch (error) {
    if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.warn('The latest release is not known:', error);
    return null;
  }
}

/** Whether the mirror has a file: it gets a release's some minutes after GitHub does. */
async function exists(url: string): Promise<boolean> {
  try {
    const answer = await fetch(url, { method: 'HEAD', next: { revalidate: KEPT }, signal: AbortSignal.timeout(10_000) });
    return answer.ok;
  } catch {
    return false;
  }
}
