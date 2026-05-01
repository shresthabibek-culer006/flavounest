import { Link, useParams } from 'react-router-dom';
import { useSavedRecipes } from '../../hooks/useSavedRecipes';
import { useRecipesData } from '../../hooks/useRecipesData';

export default function RecipeDetail() {
  const { recipeId } = useParams();
  const { recipes } = useRecipesData();
  const recipe = recipes.find((item) => item.id === recipeId) || recipes[0];
  const { savedIds, isSaved, toggleSaved } = useSavedRecipes();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:wght@700&family=Nunito:wght@400;600;700;800&display=swap');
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

        .layout { display: grid; grid-template-columns: 1.3fr 1fr; gap: 0; border-top: 1px solid #ddcaac; }
        .left { background: #f0f0f0; text-align: left; }
        .left img { width: 100%; height: 190px; object-fit: cover; display: block; }
        .left-body { padding: 16px 18px; text-align: left; }
        .pill { display: inline-block; padding: 3px 10px; border-radius: 999px; font-size: 10px; font-weight: 700; margin-right: 8px; }
        .ingredients { text-align: left; padding-left: 0; }
        .ingredients li { list-style: none; font-size: 13px; margin-bottom: 8px; color: #4f463b; text-align: left; }
        .ingredients li::before { content: '▢'; color: #d3c4aa; margin-right: 8px; }
        .right { padding: 16px; }
        .panel { background: #f7f7f7; border: 1px solid #dfceb0; border-radius: 10px; padding: 12px; margin-bottom: 10px; transition: transform .24s ease, box-shadow .24s ease; }
        .panel:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,.08); }
        .save-btn { width: 100%; border: none; background: #cb4a2b; color: #fff; border-radius: 7px; padding: 12px; font-size: 12px; font-weight: 800; letter-spacing: .08em; transition: transform .2s ease, box-shadow .2s ease, background .2s ease; }
        .save-btn:hover { transform: translateY(-1px); background: #b64025; box-shadow: 0 8px 16px rgba(203,74,43,.25); cursor: pointer; }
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

          <section className="layout">
            <div className="left">
              <img src={recipe.image} alt={recipe.title} />
              <div className="left-body">
                <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 46, marginBottom: 10, color: '#1A1A1A' }}>{recipe.title}</h1>
                <p style={{ fontSize: 13, color: '#7c6f5d', marginBottom: 12 }}>{recipe.chefName}</p>
                <div style={{ marginBottom: 14 }}>
                  <span className="pill" style={{ background: '#3f6e4f', color: '#fff' }}>{recipe.category}</span>
                  <span className="pill" style={{ background: '#e8dcc3', color: '#52483b' }}>🕒 {recipe.timeLabel}</span>
                  <span className="pill" style={{ background: '#f6dfd8', color: '#c4472a' }}>{recipe.difficulty}</span>
                </div>
                <h3 style={{ fontSize: 12, letterSpacing: '.1em', color: '#726556', marginBottom: 10 }}>INGREDIENTS</h3>
                <ul className="ingredients">
                  {(recipe.ingredients || []).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </div>

            <div className="right">
              <div className="panel">
                <button className="save-btn" onClick={() => toggleSaved(recipe.id)}>
                  {isSaved(recipe.id) ? 'SAVED RECIPE' : 'SAVE RECIPE'}
                </button>
              </div>
              <div className="panel">
                <p style={{ fontSize: 10, letterSpacing: '.09em', color: '#8a7962', marginBottom: 8 }}>PER SERVING</p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 12 }}>
                  <div><strong style={{ fontSize: 30, fontFamily: 'Fraunces, serif' }}>{recipe.prepTimeMinutes || 30}</strong><p style={{ fontSize: 10, color: '#7f7363' }}>PREP MIN</p></div>
                  <div><strong style={{ fontSize: 30, fontFamily: 'Fraunces, serif' }}>{recipe.views || 0}</strong><p style={{ fontSize: 10, color: '#7f7363' }}>VIEWS</p></div>
                  <div><strong style={{ fontSize: 30, fontFamily: 'Fraunces, serif' }}>{recipe.status === 'published' ? 'Live' : 'Draft'}</strong><p style={{ fontSize: 10, color: '#7f7363' }}>STATUS</p></div>
                </div>
              </div>
              <h3 style={{ margin: '12px 0 8px', fontFamily: 'Fraunces, serif' }}>Instructions</h3>
              <div className="panel">
                <p style={{ fontSize: 12, color: '#6c5f4f', whiteSpace: 'pre-wrap' }}>{recipe.instructions}</p>
              </div>
              <Link to="/recipes" style={{ display: 'inline-block', marginTop: 6, color: '#cb4a2b', fontWeight: 700, textDecoration: 'none' }}>← Back to all recipes</Link>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}

