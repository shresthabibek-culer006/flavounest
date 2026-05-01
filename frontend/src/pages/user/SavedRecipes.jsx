import { Link } from 'react-router-dom';
import { recipes } from '../../data/recipes';
import { useSavedRecipes } from '../../hooks/useSavedRecipes';

export default function SavedRecipes() {
  const { savedIds, isSaved, toggleSaved } = useSavedRecipes();
  const savedRecipes = recipes.filter((recipe) => savedIds.includes(recipe.id));

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Nunito:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; min-height: 100%; }
        .page-shell { min-height: 100vh; background: #efe4cd; font-family: 'Nunito', sans-serif; color: #1a1a1a; }
        .page-inner { max-width: 1360px; margin: 0 auto; }

        .nav-link { text-decoration: none; color: #7a6d5a; font-size: 13px; font-weight: 700; padding-bottom: 6px; position: relative; letter-spacing: .01em; }
        .nav-link::after { content: ''; position: absolute; bottom: 0; left: 0; width: 0; height: 2px; background: #cb4a2b; transition: width .22s ease; }
        .nav-link:hover::after, .nav-link.active::after { width: 100%; }
        .nav-link.active, .nav-link:hover { color: #1a1a1a; }

        .nav-icon-btn { width: 32px; height: 32px; border-radius: 50%; border: 1px solid #dfceb0; background: #f1e7d2; color: #8f7e67; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: transform .2s ease, background .2s ease, border-color .2s ease; }
        .nav-icon-btn:hover { transform: translateY(-1px); background: #fff7e8; border-color: #ccb48d; }
        .nav-icon-btn.profile { background: #e6d0a8; border-color: #e6d0a8; color: #8f6e42; }
        .nav-icon-svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
        .notif-wrap { position: relative; display: inline-flex; }
        .notif-dot { position: absolute; right: -3px; top: -3px; min-width: 14px; height: 14px; padding: 0 3px; border-radius: 999px; background: #cb4a2b; color: #fff; font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; border: 1.5px solid #efe4cd; }

        .content { padding: 18px 24px 30px; animation: fadeUp .35s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
        .head { display: flex; justify-content: space-between; align-items: end; margin-bottom: 14px; }
        .subtabs { display: flex; gap: 8px; margin: 10px 0 14px; flex-wrap: wrap; }
        .tab { padding: 4px 11px; border-radius: 999px; border: 1px solid #dfceb0; background: #f2e7d2; font-size: 10px; color: #6f6251; font-weight: 700; letter-spacing: .03em; }
        .tab.active { background: #cb4a2b; color: #fff; border-color: #cb4a2b; }

        .cards { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; }
        .card { background: #f7f7f7; border: 1px solid #e4d4b7; border-radius: 10px; overflow: hidden; text-decoration: none; color: inherit; transition: transform .28s ease, box-shadow .28s ease, border-color .28s ease; }
        .card:hover { transform: translateY(-4px); box-shadow: 0 12px 24px rgba(0,0,0,.12); border-color: #d9c29a; }
        .img-wrap { position: relative; overflow: hidden; }
        .card img { width: 100%; height: 170px; object-fit: cover; display: block; transition: transform .4s ease; }
        .card:hover img { transform: scale(1.04); }
        .card-body { padding: 10px 10px 12px; text-align: left; }
        .pill { display: inline-block; padding: 2px 8px; font-size: 9px; color: #fff; border-radius: 99px; background: #3f6e4f; margin-bottom: 7px; font-weight: 700; letter-spacing: .05em; }
        .card-title { font-weight: 700; font-size: 14px; margin-bottom: 5px; font-family: 'Fraunces', serif; }
        .meta { font-size: 11px; color: #7f7363; margin-bottom: 8px; }
        .bottom { display: flex; justify-content: space-between; align-items: center; }
        .rating { font-size: 11px; color: #cb4a2b; font-weight: 700; }
        .save-btn { border: 1px solid #dfceb0; background: #fff; color: #cb4a2b; border-radius: 6px; padding: 4px 8px; font-size: 10px; font-weight: 700; cursor: pointer; transition: background .2s ease, transform .2s ease; }
        .save-btn:hover { background: #fef0ec; transform: translateY(-1px); }
        .save-btn.saved { background: #cb4a2b; border-color: #cb4a2b; color: #fff; }

        .empty { border: 1px dashed #d2bf9f; border-radius: 10px; padding: 30px; text-align: center; color: #7f7363; background: #f4ead6; }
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
              <Link to="/recipes" className="nav-link">Recipes</Link>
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

          <div className="content">
            <div className="head">
              <div>
                <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 36, color: '#1A1A1A' }}>Saved Recipes <span style={{ fontSize: 13, color: '#cb4a2b' }}>({savedRecipes.length})</span></h1>
              </div>
              <select style={{ width: 130, padding: '9px 10px', border: '1px solid #dcc8a8', borderRadius: 6, fontSize: 12, background: '#f2e7d3', color: '#1a1a1a' }}>
                <option>Recently Saved</option>
              </select>
            </div>

            <div className="subtabs">
              <span className="tab active">All</span>
              {['Italian', 'Asian', 'Mexican', 'Desserts', 'Vegan'].map((x) => <span key={x} className="tab">{x}</span>)}
            </div>

            {savedRecipes.length === 0 ? (
              <div className="empty">
                <p style={{ fontWeight: 700, marginBottom: 6 }}>No saved recipes yet.</p>
                <p style={{ fontSize: 13, marginBottom: 12 }}>Save recipes from recipe detail or recipe cards, then they will show here.</p>
                <Link to="/recipes" style={{ color: '#cb4a2b', fontWeight: 700, textDecoration: 'none' }}>Browse Recipes →</Link>
              </div>
            ) : (
              <div className="cards">
                {savedRecipes.map((recipe) => (
                  <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="card">
                    <div className="img-wrap">
                      <img src={recipe.image} alt={recipe.title} />
                    </div>
                    <div className="card-body">
                      <span className="pill">{recipe.cuisine.toUpperCase()}</span>
                      <div className="card-title">{recipe.title}</div>
                      <div className="meta">{recipe.chef} • {recipe.time}</div>
                      <div className="bottom">
                        <span className="rating">★★★★★</span>
                        <button
                          type="button"
                          className={`save-btn${isSaved(recipe.id) ? ' saved' : ''}`}
                          onClick={(e) => { e.preventDefault(); toggleSaved(recipe.id); }}
                        >
                          {isSaved(recipe.id) ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

