import { useEffect, useMemo, useState } from "react";
import { FaGithub } from "react-icons/fa";
import BlurText from "../../components/reactbits/BlurText";
import SpotlightCard from "../../components/reactbits/SpotlightCard";
import "./Github.css";

const GITHUB_USER = "AinurRaftuzzaki";

const LANG_COLORS = {
  JavaScript: "#f7df1e",
  TypeScript: "#3178c6",
  HTML: "#e34f26",
  CSS: "#264de4",
  PHP: "#777bb4",
  Python: "#3572A5",
  Java: "#b07219",
  "Jupyter Notebook": "#DA5B0B",
  "C++": "#f34b7d",
  "C#": "#178600",
};

const FALLBACK_LANGUAGES = [
  { name: "JavaScript", percent: 38.5, color: "#f7df1e" },
  { name: "HTML", percent: 24.0, color: "#e34f26" },
  { name: "CSS", percent: 18.2, color: "#264de4" },
  { name: "PHP", percent: 11.3, color: "#777bb4" },
  { name: "Java", percent: 8.0, color: "#b07219" },
];

const MONTHS = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function buildFallbackGrid() {
  const cols = 52;
  const rows = 7;
  const grid = [];
  for (let c = 0; c < cols; c++) {
    const week = [];
    for (let r = 0; r < rows; r++) {
      const seed = (c * 17 + r * 31) % 13;
      const level = seed < 6 ? 0 : seed < 9 ? 1 : seed < 11 ? 2 : seed === 11 ? 3 : 4;
      week.push({ date: "", count: level * 2, level });
    }
    grid.push(week);
  }
  return grid;
}

export default function Github() {
  const [stats, setStats] = useState({
    repos: 12,
    stars: 4,
    forks: 1,
    followers: 8,
  });
  const [languages, setLanguages] = useState(FALLBACK_LANGUAGES);
  const [weeks, setWeeks] = useState(() => buildFallbackGrid());
  const [snakeIdx, setSnakeIdx] = useState(0);

  useEffect(() => {
    let active = true;

    async function loadGithubData() {
      try {
        const [userRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${GITHUB_USER}`),
          fetch(
            `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`
          ),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`
          ),
        ]);

        if (userRes.ok && reposRes.ok && active) {
          const userData = await userRes.json();
          const reposData = await reposRes.json();

          if (Array.isArray(reposData)) {
            const totalStars = reposData.reduce(
              (acc, r) => acc + (r.stargazers_count || 0),
              0
            );
            const totalForks = reposData.reduce(
              (acc, r) => acc + (r.forks_count || 0),
              0
            );

            setStats({
              repos: userData.public_repos ?? reposData.length,
              stars: totalStars,
              forks: totalForks,
              followers: userData.followers ?? 0,
            });

            const langCounts = {};
            reposData.forEach((repo) => {
              if (repo.language) {
                langCounts[repo.language] =
                  (langCounts[repo.language] || 0) + 1;
              }
            });

            const totalLangRepos = Object.values(langCounts).reduce(
              (a, b) => a + b,
              0
            );

            if (totalLangRepos > 0) {
              const sortedLangs = Object.entries(langCounts)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 6)
                .map(([name, count]) => ({
                  name,
                  percent: Number(((count / totalLangRepos) * 100).toFixed(1)),
                  color: LANG_COLORS[name] || "#22d3ee",
                }));
              setLanguages(sortedLangs);
            }
          }
        }

        if (contribRes.ok && active) {
          const contribData = await contribRes.json();
          if (Array.isArray(contribData?.contributions)) {
            const list = contribData.contributions.slice(-364);
            const grouped = [];
            for (let i = 0; i < list.length; i += 7) {
              grouped.push(list.slice(i, i + 7));
            }
            if (grouped.length > 0) {
              setWeeks(grouped);
            }
          }
        }
      } catch {
        // Keep fallback data gracefully if offline or rate-limited
      }
    }

    loadGithubData();
    return () => {
      active = false;
    };
  }, []);

  // Build serpentine path for the Contribution Snake animation
  const snakePath = useMemo(() => {
    const path = [];
    const cols = weeks.length;
    for (let c = 0; c < cols; c++) {
      const rows = weeks[c].length;
      if (c % 2 === 0) {
        for (let r = 0; r < rows; r++) path.push(`${c}-${r}`);
      } else {
        for (let r = rows - 1; r >= 0; r--) path.push(`${c}-${r}`);
      }
    }
    return path;
  }, [weeks]);

  useEffect(() => {
    if (snakePath.length === 0) return;
    const timer = setInterval(() => {
      setSnakeIdx((prev) => (prev + 1) % snakePath.length);
    }, 115);
    return () => clearInterval(timer);
  }, [snakePath]);

  const snakeBody = useMemo(() => {
    const len = 7;
    const map = new Map();
    for (let i = 0; i < len; i++) {
      const idx = (snakeIdx - i + snakePath.length) % snakePath.length;
      map.set(snakePath[idx], i);
    }
    return map;
  }, [snakeIdx, snakePath]);

  return (
    <section className="section-wrapper github-section" id="github">
      <div className="section-header">
        <span className="section-kicker">05 / ~/GitHub</span>
        <BlurText as="h2" text="OPEN SOURCE" className="section-heading github-title" />
        <a
          href={`https://github.com/${GITHUB_USER}`}
          target="_blank"
          rel="noreferrer"
          className="github-handle-pill"
        >
          <FaGithub />
          <span>@{GITHUB_USER.toUpperCase()}</span>
        </a>
      </div>

      {/* Top Bento Row: Stats + Most Used Languages */}
      <div className="github-top-grid">
        <SpotlightCard className="github-stats-card">
          <div className="stats-bento-grid">
            <div className="stat-box">
              <span className="stat-number">{stats.repos}</span>
              <span className="stat-label">REPOSITORIES</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">{stats.stars}</span>
              <span className="stat-label">TOTAL STARS</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">{stats.forks}</span>
              <span className="stat-label">TOTAL FORKS</span>
            </div>
            <div className="stat-box">
              <span className="stat-number">{stats.followers}</span>
              <span className="stat-label">FOLLOWERS</span>
            </div>
          </div>
        </SpotlightCard>

        <SpotlightCard className="github-langs-card">
          <h3 className="github-card-label">MOST USED LANGUAGES</h3>
          <div className="langs-list">
            {languages.map((lang) => (
              <div className="lang-row" key={lang.name}>
                <div className="lang-meta">
                  <span className="lang-name">
                    <span
                      className="lang-dot"
                      style={{ backgroundColor: lang.color }}
                    />
                    {lang.name}
                  </span>
                  <span className="lang-percent">{lang.percent}%</span>
                </div>
                <div className="lang-bar-track">
                  <div
                    className="lang-bar-fill"
                    style={{
                      width: `${Math.max(lang.percent, 4)}%`,
                      backgroundColor: lang.color,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>

      {/* Contribution Graph */}
      <div className="github-block">
        <h3 className="github-block-heading">CONTRIBUTION GRAPH</h3>
        <SpotlightCard className="contrib-card">
          <div className="contrib-months">
            {MONTHS.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>
          <div className="contrib-body">
            <div className="contrib-days">
              <span>Mon</span>
              <span>Wed</span>
              <span>Fri</span>
            </div>
            <div className="contrib-grid">
              {weeks.map((week, cIdx) => (
                <div className="contrib-col" key={cIdx}>
                  {week.map((day, rIdx) => (
                    <span
                      key={`${cIdx}-${rIdx}`}
                      className={`contrib-cell level-${day.level || 0}`}
                      title={
                        day.date
                          ? `${day.date}: ${day.count} contributions`
                          : `${day.count} contributions`
                      }
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </SpotlightCard>
      </div>

      {/* Contribution Snake */}
      <div className="github-block">
        <h3 className="github-block-heading">CONTRIBUTION SNAKE</h3>
        <SpotlightCard className="contrib-card snake-card">
          <div className="contrib-grid snake-grid">
            {weeks.map((week, cIdx) => (
              <div className="contrib-col" key={cIdx}>
                {week.map((day, rIdx) => {
                  const key = `${cIdx}-${rIdx}`;
                  const segIndex = snakeBody.get(key);
                  const isHead = segIndex === 0;
                  const isSnake = segIndex !== undefined;

                  return (
                    <span
                      key={key}
                      className={`contrib-cell snake-cell level-${day.level || 0} ${
                        isHead ? "snake-head" : isSnake ? "snake-body" : ""
                      }`}
                    />
                  );
                })}
              </div>
            ))}
          </div>
        </SpotlightCard>
      </div>
    </section>
  );
}
