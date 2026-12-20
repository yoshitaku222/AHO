// Cloudflare Cron Trigger. No public HTTP endpoint.
const repo = 'yoshitaku222/AHO';
const revision = 'https://infinite-chaos-git.pages.dev/revision.txt';

async function latestCommit() {
  const headers = { 'User-Agent': 'infinite-chaos-sync' };
  const response = await fetch(`https://api.github.com/repos/${repo}/branches/main`, { headers });
  if (response.ok) return (await response.json()).commit.sha;

  // Unauthenticated GitHub API limits are shared by clients on an egress IP.
  const feed = await fetch(`https://github.com/${repo}/commits/main.atom`, { headers });
  if (!feed.ok) throw new Error(`GitHub: ${response.status}, feed: ${feed.status}`);
  return (await feed.text()).match(/<id>tag:github.com,2008:Grit::Commit\/([a-f0-9]{40})<\/id>/)?.[1];
}

export default {
  async scheduled(event, env) {
    const sha = await latestCommit();
    if (!/^[a-f0-9]{40}$/.test(sha)) throw new Error('Invalid GitHub revision');
    const live = await fetch(revision, { cache: 'no-store' });
    if (!live.ok) throw new Error(`Pages: ${live.status}`);
    const published = (await live.text()).trim();
    if (!/^[a-f0-9]{40}$/.test(published)) throw new Error('Invalid Pages revision');
    if (sha === published) return;

    const last = await env.STATE.get('attempt', 'json');
    const attempts = last?.sha === sha ? last.count : 0;
    if (attempts >= 3 || (attempts && event.scheduledTime - last.time < 600000)) return;

    await env.STATE.put('attempt', JSON.stringify({sha, count: attempts + 1, time: event.scheduledTime}));
    const result = await fetch(env.DEPLOY_HOOK, { method: 'POST', redirect: 'manual' });
    if (!result.ok || !(await result.json()).success) throw new Error(`Deploy hook: ${result.status}`);
    console.log({event: 'deployment-requested', sha, published});
  }
};
