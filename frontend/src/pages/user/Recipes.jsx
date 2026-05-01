import { Link } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { useSavedRecipes } from '../../hooks/useSavedRecipes';
import { useRecipesData } from '../../hooks/useRecipesData';

export default function Recipes() {
  const { savedIds } = useSavedRecipes();
  const { recipes } = useRecipesData();
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('newest');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const base = q
      ? recipes.filter((r) => {
          const title = (r.title || '').toLowerCase();
          const chef = (r.chefName || '').toLowerCase();
          const cat = (r.category || '').toLowerCase();
          return title.includes(q) || chef.includes(q) || cat.includes(q);
        })
      : recipes;

    const sorted = [...base];
    if (sort === 'views') sorted.sort((a, b) => (b.views || 0) - (a.views || 0));
    else sorted.sort((a, b) => String(b.id).localeCompare(String(a.id))); // newest-ish
    return sorted;
  }, [recipes, search, sort]);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,700&family=Nunito:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; min-height: 100%; }

        .page-shell { min-height: 100vh; background: #efe4cd; font-family: 'Nunito', sans-serif; color: #1a1a1a; }
        .page-inner { max-width: 1360px; margin: 0 auto; }
        .nav-link { text-decoration: none; color: #7a6d5a; font-size: 13px; font-weight: 700; padding-bottom: 6px; position: relative; letter-spacing: .01em; }
        .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: #cb4a2b; transition: width .2s; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link.active, .nav-link:hover { color: #1a1a1a; }
        .nav-icon-btn { width: 32px; height: 32px; border-radius: 50%; border: 1px solid #dfceb0; background: #f1e7d2; color: #8f7e67; display: flex; align-items: center; justify-content: center; transition: transform .2s ease, background .2s ease, border-color .2s ease; }
        .nav-icon-btn:hover { transform: translateY(-1px); background: #fff7e8; border-color: #ccb48d; }
        .nav-icon-btn.profile { background: #e6d0a8; border-color: #e6d0a8; color: #8f6e42; }
        .nav-icon-svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
        .notif-wrap { position: relative; display: inline-flex; }
        .notif-dot { position: absolute; right: -3px; top: -3px; min-width: 14px; height: 14px; padding: 0 3px; border-radius: 999px; background: #cb4a2b; color: #fff; font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; border: 1.5px solid #efe4cd; }

        .content { display: grid; grid-template-columns: 240px 1fr; gap: 18px; padding: 14px 16px 22px; }
        .sidebar { background: #e8dcc3; border: 1px solid #dfceb0; border-radius: 8px; padding: 14px 12px; transition: box-shadow .25s ease, transform .25s ease; }
        .sidebar:hover { box-shadow: 0 8px 22px rgba(0,0,0,.08); transform: translateY(-1px); }
        .input { width: 100%; padding: 9px 10px; border: 1px solid #dcc8a8; border-radius: 6px; font-size: 12px; background: #f2e7d3; color: #1a1a1a; transition: border-color .2s ease, box-shadow .2s ease; }
        .input:focus { outline: none; border-color: #cb4a2b; box-shadow: 0 0 0 3px rgba(203,74,43,.12); }
        .side-title { font-size: 10px; letter-spacing: .09em; color: #9b8a73; margin-bottom: 8px; font-weight: 800; }
        .side-item { font-size: 12px; color: #5f5548; margin-bottom: 7px; display: flex; align-items: center; gap: 7px; transition: transform .2s ease, color .2s ease; }
        .side-item:hover { transform: translateX(2px); color: #2e2923; }
        .dot { width: 8px; height: 8px; border-radius: 50%; border: 1px solid #bda988; }
        .apply-btn { width: 100%; border: none; background: #cb4a2b; color: #fff; padding: 10px 12px; border-radius: 6px; font-size: 11px; font-weight: 800; letter-spacing: .08em; margin-top: 14px; transition: transform .2s ease, box-shadow .2s ease, background .2s ease; }
        .apply-btn:hover { transform: translateY(-1px); background: #b64025; box-shadow: 0 8px 16px rgba(203,74,43,.25); cursor: pointer; }
        .clear-btn { width: 100%; border: 1px solid #dfceb0; background: transparent; color: #5f5548; padding: 10px 12px; border-radius: 6px; font-size: 11px; font-weight: 800; letter-spacing: .08em; margin-top: 10px; transition: transform .2s ease, background .2s ease, border-color .2s ease; }
        .clear-btn:hover { transform: translateY(-1px); background: #fff7e8; border-color: #ccb48d; cursor: pointer; }

        .title-wrap { display: flex; justify-content: space-between; align-items: end; margin-bottom: 12px; }
        .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .card { background: #f7f7f7; border: 1px solid #e4d4b7; border-radius: 10px; overflow: hidden; text-decoration: none; color: inherit; transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease; }
        .card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,.12); border-color: #d9c29a; }
        .card img { width: 100%; height: 190px; object-fit: cover; display: block; transition: transform .4s ease; }
        .card:hover img { transform: scale(1.04); }
        .card-body { padding: 10px 10px 12px; text-align: left; display: flex; flex-direction: column; align-items: flex-start; }
        .pill { display: inline-block; padding: 2px 8px; font-size: 9px; color: #fff; border-radius: 99px; background: #3f6e4f; margin-bottom: 7px; font-weight: 700; letter-spacing: .05em; }
        .card-title { font-weight: 700; font-size: 14px; margin-bottom: 5px; font-family: 'Fraunces', serif; }
        .meta { font-size: 11px; color: #7f7363; margin-bottom: 8px; text-align: left; }
        .view-link { font-size: 11px; color: #c4472a; font-weight: 700; text-align: left; transition: transform .2s ease, color .2s ease; }
        .card:hover .view-link { transform: translateX(2px); color: #a73a20; }
      `}</style>

      <div className="page-shell">
        <div className="page-inner">
          <nav style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 24px', backgroundColor: '#efe4cd', borderBottom: '1px solid #e1d3ba' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '22px', height: '22px', color: '#1A1A1A' }}>
                <path d="M4.5 10.5h15l-1.5 8h-12z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M8 6.5v2.2M12 5v3.7M16 6.5v2.2" fill="none" stroke="#cb4a2b" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '30px', letterSpacing: '-0.02em', lineHeight: 1 }}>
                <span style={{ color: '#1A1A1A' }}>Flavour</span><span style={{ color: '#cb4a2b' }}>Nest</span>
              </span>
            </div>
            <div style={{ display: 'flex', gap: '30px', alignItems: 'center', marginLeft: '56px', marginRight: 'auto' }}>
              <Link to="/home" className="nav-link">Home</Link>
              <Link to="/recipes" className="nav-link active">Recipes</Link>
              <Link to="/chefs" className="nav-link">Chefs</Link>
              <a href="#" className="nav-link">About</a>
            </div>
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
              <button className="nav-icon-btn" aria-label="Search"><svg viewBox="0 0 24 24" className="nav-icon-svg"><circle cx="11" cy="11" r="6.5" /><path d="M16 16L21 21" /></svg></button>
              <div className="notif-wrap">
                <Link to="/saved" className="nav-icon-btn" aria-label="Saved recipes"><svg viewBox="0 0 24 24" className="nav-icon-svg"><path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.7L6 20V5.5a1 1 0 0 1 1-1z" /></svg></Link>
                <span className="notif-dot">{savedIds.length}</span>
              </div>
              <Link to="/profile" className="nav-icon-btn profile" aria-label="Profile"><svg viewBox="0 0 24 24" className="nav-icon-svg"><circle cx="12" cy="8.2" r="3.2" /><path d="M5.5 19.5c1.6-3 4-4.5 6.5-4.5s4.9 1.5 6.5 4.5" /></svg></Link>
            </div>
          </nav>

          <section className="content">
            <aside className="sidebar">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                <strong style={{ fontSize: 12 }}>Filters</strong>
                <span style={{ fontSize: 10, color: '#8c7a61' }}>Clear All</span>
              </div>
              <div className="side-title">SEARCH</div>
              <input
                className="input"
                placeholder="Search by recipe, chef, category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div style={{ height: 14 }} />
              <div className="side-title">CATEGORY</div>
              {['Italian', 'Asian', 'Mexican', 'Desserts', 'Vegan', 'Breakfast'].map((x) => <div key={x} className="side-item"><span className="dot" />{x}</div>)}
              <div style={{ height: 8 }} />
              <div className="side-title">DIFFICULTY</div>
              {['Easy', 'Medium', 'Hard'].map((x) => <div key={x} className="side-item"><span className="dot" />{x}</div>)}
              <button className="apply-btn" type="button">APPLY FILTERS</button>
              <button
                className="clear-btn"
                type="button"
                onClick={() => setSearch('')}
                disabled={!search.trim()}
                style={!search.trim() ? { opacity: 0.5, cursor: 'not-allowed' } : undefined}
              >
                CLEAR SEARCH
              </button>
            </aside>

            <main>
              <div className="title-wrap">
                <div>
                  <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 36, color: '#1A1A1A' }}>All Recipes</h1>
                  <p style={{ fontSize: 12, color: '#7c6f5d' }}>
                    Showing {filtered.length} recipes
                    {search.trim() ? (
                      <>
                        {' '}for <strong style={{ color: '#1A1A1A' }}>"{search.trim()}"</strong>
                      </>
                    ) : null}
                  </p>
                </div>
                <select className="input" style={{ width: 160 }} value={sort} onChange={(e) => setSort(e.target.value)}>
                  <option value="newest">Newest First</option>
                  <option value="views">Most Viewed</option>
                </select>
              </div>
              <div className="cards">
                {filtered.map((recipe) => (
                  <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="card">
                    <img src={recipe.image} alt={recipe.title} />
                    <div className="card-body">
                      <span className="pill">{recipe.category.toUpperCase()}</span>
                      <div className="card-title">{recipe.title}</div>
                      <div className="meta">{recipe.chefName} • {recipe.timeLabel}</div>
                      <div className="view-link">View →</div>
                    </div>
                  </Link>
                ))}
              </div>

              {filtered.length === 0 ? (
                <div style={{ marginTop: 16, padding: 16, background: '#f7f7f7', border: '1px solid #e4d4b7', borderRadius: 10, textAlign: 'left' }}>
                  <strong style={{ fontFamily: 'Fraunces, serif', fontSize: 18, color: '#1A1A1A' }}>No results found</strong>
                  <p style={{ marginTop: 6, fontSize: 13, color: '#7c6f5d' }}>
                    Try searching with a different recipe name, chef, or category.
                  </p>
                </div>
              ) : null}
            </main>
          </section>
        </div>
      </div>
    </>
  );
}

