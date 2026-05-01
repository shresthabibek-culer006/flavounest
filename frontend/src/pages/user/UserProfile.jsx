import { Link, useNavigate } from 'react-router-dom';
import { useSavedRecipes } from '../../hooks/useSavedRecipes';
import { useAuth } from '../../context/AuthContext';
import { useRecipesData } from '../../hooks/useRecipesData';

export default function UserProfile() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { recipes } = useRecipesData();
  const { savedIds, isSaved, toggleSaved } = useSavedRecipes();
  const savedRecipes = recipes.filter((recipe) => savedIds.includes(recipe.id));

  const handleLogout = () => {
    logout();
    navigate('/login', { state: { message: 'Logged out successfully.' } });
  };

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

        .cover-wrap { position: relative; border-bottom: 1px solid #dcc8a8; }
        .cover {
          height: 170px;
          background: linear-gradient(120deg, rgba(0,0,0,.7), rgba(0,0,0,.35)), url('https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?w=1600&q=80') center/cover no-repeat;
          animation: fadeIn .5s ease both;
        }
        .edit-cover { position: absolute; right: 16px; top: 14px; border: 1px solid #ffffff66; color: #fff; background: #00000040; border-radius: 999px; font-size: 10px; padding: 6px 10px; }

        .profile-head {
          background: #f8f8f8;
          padding: 16px 22px 20px;
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          animation: fadeUp .42s ease both;
        }
        .avatar {
          width: 82px; height: 82px; border-radius: 50%; object-fit: cover;
          border: 3px solid #fff; margin-top: -54px; box-shadow: 0 8px 20px rgba(0,0,0,.2);
          transition: transform .25s ease;
        }
        .avatar:hover { transform: scale(1.03); }
        .edit-btn {
          border: 1px solid #cb4a2b; color: #cb4a2b; background: #fff;
          border-radius: 6px; padding: 7px 12px; font-size: 11px; font-weight: 700;
          transition: background .2s ease, color .2s ease, transform .2s ease;
        }
        .edit-btn:hover { background: #cb4a2b; color: #fff; transform: translateY(-1px); }
        .logout-btn {
          border: 1px solid #cb4a2b;
          color: #cb4a2b;
          background: #fff;
          border-radius: 6px;
          padding: 7px 12px;
          font-size: 11px;
          font-weight: 700;
          transition: background .2s ease, color .2s ease, transform .2s ease;
        }
        .logout-btn:hover { background: #cb4a2b; color: #fff; transform: translateY(-1px); cursor: pointer; }

        .content { display: grid; grid-template-columns: 1.3fr .85fr; gap: 16px; padding: 14px 16px 28px; }
        .panel { background: #f7f7f7; border: 1px solid #e0cfb2; border-radius: 10px; padding: 12px; box-shadow: 0 2px 10px rgba(0,0,0,.04); transition: transform .22s ease, box-shadow .22s ease; }
        .panel:hover { transform: translateY(-2px); box-shadow: 0 10px 20px rgba(0,0,0,.08); }

        .cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-top: 10px; }
        .card { background: #fff; border: 1px solid #e4d4b7; border-radius: 10px; overflow: hidden; text-decoration: none; color: inherit; transition: transform .26s ease, box-shadow .26s ease; }
        .card:hover { transform: translateY(-3px); box-shadow: 0 10px 20px rgba(0,0,0,.12); }
        .card img { width: 100%; height: 124px; object-fit: cover; display: block; transition: transform .35s ease; }
        .card:hover img { transform: scale(1.04); }
        .card-body { padding: 9px 10px 10px; }
        .pill { display: inline-block; padding: 2px 8px; font-size: 9px; color: #fff; border-radius: 99px; background: #3f6e4f; margin-bottom: 6px; font-weight: 700; letter-spacing: .05em; }
        .card-title { font-family: 'Fraunces', serif; font-size: 14px; margin-bottom: 4px; }
        .meta { font-size: 11px; color: #7f7363; margin-bottom: 8px; }
        .save-btn {
          border: 1px solid #dfceb0; background: #fff; color: #cb4a2b; border-radius: 6px;
          padding: 4px 8px; font-size: 10px; font-weight: 700; cursor: pointer;
          transition: transform .2s ease, background .2s ease;
        }
        .save-btn:hover { transform: translateY(-1px); background: #fef0ec; }
        .save-btn.saved { background: #cb4a2b; border-color: #cb4a2b; color: #fff; }

        .empty { border: 1px dashed #d2bf9f; border-radius: 10px; padding: 24px; text-align: center; color: #7f7363; background: #f4ead6; margin-top: 10px; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: translateY(0);} }
        @keyframes fadeIn { from { opacity: .6; } to { opacity: 1; } }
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
              <Link to="/home" className="nav-link active">Home</Link>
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

          <section className="cover-wrap">
            <div className="cover" />
            <button className="edit-cover">✎ Edit Cover</button>
          </section>

          <section className="profile-head">
            <div>
              <img className="avatar" src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80" alt="User profile" />
              <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 42, color:'#000', marginTop: 8 }}>
                Welcome Back, {user?.fullName || 'Foodie'}
              </h1>
              <p style={{ color: '#7d6f5d', fontSize: 13, marginTop: 3 }}>{user?.email || 'homecook@flavournest.com'}</p>
              <p style={{ color: '#8f8170', fontSize: 12, marginTop: 10, maxWidth: 540 }}>
                Curating favorite recipes from top chefs and discovering delicious ideas every day.
              </p>
            </div>
            <button className="edit-btn">✎ Edit Profile</button>
          </section>

          <section className="content">
            <div className="panel">
              <h2 style={{ fontFamily: 'Fraunces, serif', color:'#000', fontSize: 26 }}>My Saved Recipes</h2>
              <p style={{ color: '#8c7d68', fontSize: 12, marginTop: 3 }}>
                Your favorite dishes are collected here. ({savedRecipes.length} saved)
              </p>
              {savedRecipes.length === 0 ? (
                <div className="empty">
                  <p style={{ fontWeight: 700, marginBottom: 6 }}>No saved recipes yet.</p>
                  <p style={{ fontSize: 13, marginBottom: 10 }}>Go to recipes and save dishes you like. They will appear here automatically.</p>
                  <Link to="/recipes" style={{ color: '#cb4a2b', fontWeight: 700, textDecoration: 'none' }}>Browse Recipes →</Link>
                </div>
              ) : (
                <div className="cards">
                  {savedRecipes.map((recipe) => (
                    <Link key={recipe.id} to={`/recipes/${recipe.id}`} className="card">
                      <img src={recipe.image} alt={recipe.title} />
                      <div className="card-body">
                        <span className="pill">{recipe.category.toUpperCase()}</span>
                        <div className="card-title">{recipe.title}</div>
                        <div className="meta">{recipe.chefName} • {recipe.timeLabel}</div>
                        <button
                          type="button"
                          className={`save-btn${isSaved(recipe.id) ? ' saved' : ''}`}
                          onClick={(e) => { e.preventDefault(); toggleSaved(recipe.id); }}
                        >
                          {isSaved(recipe.id) ? 'Saved' : 'Save'}
                        </button>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <aside className="panel">
              <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 24, marginBottom: 10 }}>About Me</h3>
              <p style={{ fontSize: 13, color: '#6c5f4f', lineHeight: 1.7 }}>
                I love exploring global flavors and collecting reliable recipes for every mood.
                This profile is focused on personal saved recipes and food inspiration.
              </p>
              <hr style={{ border: 'none', borderTop: '1px solid #dfceb0', margin: '14px 0' }} />
              <p style={{ fontSize: 12, color: '#8f8170', marginBottom: 6 }}>📍 Kathmandu, Nepal</p>
              <p style={{ fontSize: 12, color: '#8f8170', marginBottom: 6 }}>✉ {user?.email || 'homecook@flavournest.com'}</p>
              <p style={{ fontSize: 12, color: '#8f8170' }}>Member Since: January 2026</p>
              <button type="button" className="logout-btn" style={{ marginTop: 14 }} onClick={handleLogout}>
                Logout
              </button>
            </aside>
          </section>
        </div>
      </div>
    </>
  );
}

