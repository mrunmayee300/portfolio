import { NextResponse } from "next/server";

const USER = "mrunmayee300";

export const revalidate = 3600;

export async function GET() {
  try {
    const headers: HeadersInit = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${USER}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://api.github.com/users/${USER}/repos?per_page=12&sort=updated`,
        { headers, next: { revalidate: 3600 } }
      ),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json(
        { error: "GitHub API unavailable" },
        { status: 502 }
      );
    }

    const user = await userRes.json();
    const repos = await reposRes.json();

    return NextResponse.json({
      public_repos: user.public_repos,
      followers: user.followers,
      following: user.following,
      avatar_url: user.avatar_url,
      html_url: user.html_url,
      repos: repos.map(
        (r: {
          name: string;
          description: string | null;
          html_url: string;
          language: string | null;
          stargazers_count: number;
          forks_count: number;
          updated_at: string;
        }) => ({
          name: r.name,
          description: r.description,
          html_url: r.html_url,
          language: r.language,
          stargazers_count: r.stargazers_count,
          forks_count: r.forks_count,
          updated_at: r.updated_at,
        })
      ),
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch GitHub" }, { status: 500 });
  }
}
