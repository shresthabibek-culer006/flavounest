import { Link } from 'react-router-dom';
import { useSavedRecipes } from '../../hooks/useSavedRecipes';
import { useFollowedChefs } from '../../hooks/useFollowedChefs';

const chefs = [
  { id: 'marco-rossi', name: 'Marco Rossi', cuisine: 'Italian Cuisine', recipes: 48, followers: '12.4k', reviews: 312, color: '#cb4a2b', img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=300&q=80' },
  { id: 'yuki-tanaka', name: 'Yuki Tanaka', cuisine: 'Japanese & Asian', recipes: 61, followers: '9.8k', reviews: 278, color: '#3f6e4f', img: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=300&q=80' },
  { id: 'amara-osei', name: 'Amara Osei', cuisine: 'Plant-based Vegan', recipes: 53, followers: '7.2k', reviews: 194, color: '#2f8a7a', img: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&q=80' },
  { id: 'carlos-mendez', name: 'Carlos Mendez', cuisine: 'Mexican & Latin', recipes: 55, followers: '10.1k', reviews: 221, color: '#9f5a24', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&q=80' },
  { id: 'pierre-dupont', name: 'Pierre Dupont', cuisine: 'French Fine Dining', recipes: 72, followers: '18.6k', reviews: 355, color: '#7e66b6', img: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=300&q=80' },
  { id: 'sofia-petrov', name: 'Sofia Petrov', cuisine: 'Desserts & Pastry', recipes: 40, followers: '6.5k', reviews: 161, color: '#b881b8', img: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&q=80' },
  { id: 'james-okafor', name: 'James Okafor', cuisine: 'BBQ & Grilled', recipes: 29, followers: '5.9k', reviews: 143, color: '#4c7db8', img: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?w=300&q=80' },
  { id: 'lin-wei', name: 'Lin Wei', cuisine: 'Chinese Dim Sum', recipes: 37, followers: '8.4k', reviews: 249, color: '#3f6e4f', img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=300&q=80' },
  { id: 'rosa-garcia', name: 'Rosa Garcia', cuisine: 'Mexican Street Food', recipes: 44, followers: '7.8k', reviews: 199, color: '#c38d3f', img: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&q=80' },
  { id: 'ethan-brooks', name: 'Ethan Brooks', cuisine: 'American Comfort', recipes: 52, followers: '8.1k', reviews: 188, color: '#6b9955', img: 'https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=300&q=80' },
];

export default function Chefs() {
  const { savedIds } = useSavedRecipes();
  const { isFollowed, toggleFollow } = useFollowedChefs();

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
        .nav-icon-btn { width: 32px; height: 32px; border-radius: 50%; border: 1px solid #dfceb0; background: #f1e7d2; color: #8f7e67; display: flex; align-items: center; justify-content: center; text-decoration: none; transition: transform .2s, background .2s, border-color .2s; }
        .nav-icon-btn:hover { transform: translateY(-1px); background: #fff7e8; border-color: #ccb48d; }
        .nav-icon-btn.profile { background: #e6d0a8; border-color: #e6d0a8; color: #8f6e42; }
        .nav-icon-svg { width: 15px; height: 15px; stroke: currentColor; fill: none; stroke-width: 1.9; stroke-linecap: round; stroke-linejoin: round; }
        .notif-wrap { position: relative; display: inline-flex; }
        .notif-dot { position: absolute; right: -3px; top: -3px; min-width: 14px; height: 14px; padding: 0 3px; border-radius: 999px; background: #cb4a2b; color: #fff; font-size: 9px; font-weight: 700; display: flex; align-items: center; justify-content: center; border: 1.5px solid #efe4cd; }

        .content { padding: 18px 24px 28px; animation: fadeUp .35s ease both; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(8px);} to { opacity: 1; transform: translateY(0);} }
        .head { text-align: center; margin-bottom: 14px; }
        .search { max-width: 470px; margin: 10px auto 0; width: 100%; border: 1px solid #dcc8a8; border-radius: 8px; padding: 10px 12px; background: #f7efe0; color: #1a1a1a; font-size: 12px; }
        .filters { display: flex; justify-content: center; gap: 8px; margin: 10px 0 16px; flex-wrap: wrap; }
        .chip { border: 1px solid #dfceb0; background: #f6ecda; color: #736757; border-radius: 999px; font-size: 10px; padding: 4px 10px; font-weight: 700; }
        .chip.active { background: #1a1a1a; color: #fff; border-color: #1a1a1a; }

        .grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; }
        .chef-card { background: #f7f7f7; border: 1px solid #e1d1b5; border-top: 3px solid transparent; border-radius: 10px; padding: 12px 10px; text-align: center; transition: transform .24s ease, box-shadow .24s ease, border-color .24s ease; }
        .chef-card:hover { transform: translateY(-3px); box-shadow: 0 12px 24px rgba(0,0,0,.12); }
        .avatar { width: 52px; height: 52px; border-radius: 50%; object-fit: cover; border: 2px solid #fff; box-shadow: 0 2px 7px rgba(0,0,0,.15); }
        .stats { display: grid; grid-template-columns: 1fr 1px 1fr; align-items: center; margin: 10px 0 8px; }
        .follow-btn { width: 100%; border-radius: 6px; padding: 8px 10px; font-size: 11px; font-weight: 800; letter-spacing: .06em; cursor: pointer; transition: transform .2s, background .2s, color .2s, border-color .2s; border: 1px solid #7d9a88; color: #395847; background: #f1f6f2; }
        .follow-btn:hover { transform: translateY(-1px); background: #e6f2ea; }
        .follow-btn.active { border-color: #cb4a2b; background: #cb4a2b; color: #fff; }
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
              <Link to="/chefs" className="nav-link active">Chefs</Link>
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
              <h1 style={{ fontFamily: 'Fraunces, serif', fontSize: 44, color: '#1A1A1A' }}>Our Chefs</h1>
              <p style={{ fontSize: 13, color: '#8b7d68', marginTop: 3 }}>Discover talented chefs and culinary experts from around the world</p>
              <input className="search" placeholder="Search chefs by name or specialty..." />
            </div>

            <div className="filters">
              <span className="chip active">All</span>
              {['Italian', 'Asian', 'Mexican', 'Desserts', 'Vegan', 'French', 'Grilled'].map((x) => <span key={x} className="chip">{x}</span>)}
            </div>

            <div className="grid">
              {chefs.map((chef) => (
                <article key={chef.id} className="chef-card" style={{ borderTopColor: chef.color }}>
                  <img src={chef.img} alt={chef.name} className="avatar" />
                  <h3 style={{ fontFamily: 'Fraunces, serif', fontSize: 19, marginTop: 8 }}>{chef.name}</h3>
                  <p style={{ fontSize: 11, color: '#7b6f5e', marginTop: 2 }}>{chef.cuisine}</p>
                  <div className="stats">
                    <div>
                      <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24 }}>{chef.recipes}</div>
                      <div style={{ fontSize: 9, color: '#9a8b75', letterSpacing: '.08em' }}>RECIPES</div>
                    </div>
                    <div style={{ width: 1, height: 26, background: '#dfceb0' }} />
                    <div>
                      <div style={{ fontFamily: 'Fraunces, serif', fontSize: 24 }}>{chef.followers}</div>
                      <div style={{ fontSize: 9, color: '#9a8b75', letterSpacing: '.08em' }}>FOLLOWERS</div>
                    </div>
                  </div>
                  <p style={{ color: '#cb4a2b', fontSize: 10, fontWeight: 700, marginBottom: 8 }}>★★★★★ <span style={{ color: '#8f8170' }}>({chef.reviews})</span></p>
                  <button
                    className={`follow-btn${isFollowed(chef.id) ? ' active' : ''}`}
                    onClick={() => toggleFollow(chef.id)}
                  >
                    {isFollowed(chef.id) ? 'FOLLOWING' : 'FOLLOW'}
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

