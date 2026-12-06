import { NextResponse } from "next/server";

export const revalidate = 300;

export async function GET() {
  const stats = {
    github: {
      username: "prakashramav",
      publicRepos: 123,
      followers: 1,
      recentRepos: [],
      topLanguages: [],
      source: "snapshot",
    },
    leetcode: {
      username: "ArjunRathod01",
      totalSolved: 143,
      easySolved: 66,
      mediumSolved: 68,
      hardSolved: 9,
      ranking: "1,221,819",
      source: "snapshot",
    },
    codechef: {
      username: "ms240410700098",
      name: "Ramavath Prakash",
      league: "Rookie League",
      rating: null,
      source: "snapshot",
    },
    geeksforgeeks: {
      username: "ramavama78",
      name: "Ramavath Prakash",
      score: 11,
      problemsSolved: 5,
      source: "snapshot",
    },
  };

  // 1. GitHub User + Recent Repositories
  try {
    const [ghUserRes, ghReposRes] = await Promise.all([
      fetch("https://api.github.com/users/prakashramav", {
        headers: { "User-Agent": "PrakashRamavath-Portfolio" },
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 300 },
      }),
      fetch(
        "https://api.github.com/users/prakashramav/repos?sort=pushed&per_page=15",
        {
          headers: { "User-Agent": "Prakashramavath-Portfolio" },
          signal: AbortSignal.timeout(4500),
          next: { revalidate: 300 },
        }
      ),
    ]);

    if (ghUserRes.ok) {
      const gh = await ghUserRes.json();
      stats.github.publicRepos = gh.public_repos ?? stats.github.publicRepos;
      stats.github.followers = gh.followers ?? stats.github.followers;
      stats.github.source = "live";
    }

    if (ghReposRes.ok) {
      const repos = await ghReposRes.json();
      if (Array.isArray(repos)) {
        const ownRepos = repos.filter(
          (r) => !r.fork && r.name.toLowerCase() !== "prakashramav"
        );
        const langCounts = {};
        for (const repo of ownRepos) {
          if (repo.language) {
            langCounts[repo.language] = (langCounts[repo.language] || 0) + 1;
          }
        }
        const totalWithLang = Object.values(langCounts).reduce(
          (sum, n) => sum + n,
          0
        );
        stats.github.topLanguages = Object.entries(langCounts)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({
            name,
            count,
            percent: totalWithLang
              ? Math.round((count / totalWithLang) * 100)
              : 0,
          }));

        stats.github.recentRepos = ownRepos.slice(0, 4).map((repo) => ({
          name: repo.name,
          description: repo.description,
          language: repo.language,
          url: repo.html_url,
          pushedAt: repo.pushed_at,
        }));
        stats.github.source = "live";
      }
    }
  } catch {
    // Graceful fallback to verified snapshot
  }

  // 2. LeetCode Live Profile
  try {
    const lcRes = await fetch(
      "https://alfa-leetcode-api.onrender.com/userProfile/ArjunRathod01",
      {
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 300 },
      }
    );
    if (lcRes.ok) {
      const lc = await lcRes.json();
      if (lc && lc.totalSolved) {
        stats.leetcode.totalSolved = lc.totalSolved;
        stats.leetcode.easySolved = lc.easySolved ?? stats.leetcode.easySolved;
        stats.leetcode.mediumSolved =
          lc.mediumSolved ?? stats.leetcode.mediumSolved;
        stats.leetcode.hardSolved = lc.hardSolved ?? stats.leetcode.hardSolved;
        stats.leetcode.ranking = lc.ranking
          ? Number(lc.ranking).toLocaleString()
          : stats.leetcode.ranking;
        stats.leetcode.source = "live";
      }
    }
  } catch {
    // Graceful fallback
  }

  // 3. CodeChef Profile
  try {
    const ccRes = await fetch(
      "https://www.codechef.com/users/ms240410700098",
      {
        headers: {
          "User-Agent": "PrakashRamavath-Portfolio",
        },
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 300 },
      }
    );
    if (ccRes.ok) {
      const ccHtml = await ccRes.text();
      const leagueMatch = ccHtml.match(/alt="([^"]+League)"/i);
      if (leagueMatch) {
        stats.codechef.league = leagueMatch[1];
      }
      const ratingMatch = ccHtml.match(
        /<div class="rating-number">([^<]+)<\/div>/
      );
      if (ratingMatch && ratingMatch[1] && !ratingMatch[1].includes("?")) {
        stats.codechef.rating = ratingMatch[1];
      }
      stats.codechef.source = "live";
    }
  } catch {
    // Graceful fallback
  }

  // 4. GeeksforGeeks Profile
  try {
    const gfgRes = await fetch(
      "https://www.geeksforgeeks.org/profile/ramavama78",
      {
        headers: {
          "User-Agent": "PrakashRamavath-Portfolio",
        },
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 300 },
      }
    );
    if (gfgRes.ok) {
      const gfgHtml = await gfgRes.text();
      const solvedMatch = gfgHtml.match(
        /total_problems_solved\\?":\s*([0-9]+)/i
      );
      if (solvedMatch) {
        stats.geeksforgeeks.problemsSolved = parseInt(solvedMatch[1], 10);
      }
      const scoreMatch = gfgHtml.match(/score\\?":\s*([0-9]+)/i);
      if (scoreMatch) {
        stats.geeksforgeeks.score = parseInt(scoreMatch[1], 10);
      }
      stats.geeksforgeeks.source = "live";
    }
  } catch {
    // Graceful fallback
  }

  return NextResponse.json(stats);
}
