import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSavedRecipes } from '../../hooks/useSavedRecipes';

export default function Home() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const { savedIds } = useSavedRecipes();

  const handleSubscribe = () => {
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const tags = ['POPULAR RECIPES', '✦', 'CHEF TESTED', '✦', 'FRESH INGREDIENTS', '✦', 'EASY TO MAKE', '✦', 'SAVE & BOOKMARK', '✦', 'TRENDING TODAY', '✦', 'RATE & REVIEW', '✦', 'POPULAR RECIPES', '✦', 'CHEF TESTED', '✦', 'FRESH INGREDIENTS', '✦', 'EASY TO MAKE', '✦', 'SAVE & BOOKMARK', '✦', 'TRENDING TODAY', '✦', 'RATE & REVIEW', '✦'];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,wght@0,700;1,700&family=Nunito:wght@400;600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        html, body, #root { width: 100%; min-height: 100%; }

        .marquee-wrap { overflow: hidden; background: #1A1A1A; padding: 12px 0; }
        .marquee-track { display: flex; gap: 28px; width: max-content; animation: marquee 30s linear infinite; white-space: nowrap; }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }

        /* Fade-in on load */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .hero-left  { animation: fadeUp 0.6s ease both; }
        .hero-right { animation: fadeUp 0.6s ease 0.15s both; }

        /* Float bob for the floating cards */
        @keyframes bob {
          0%, 100% { transform: translateY(0); }
          50%       { transform: translateY(-6px); }
        }
        .float-bob { animation: bob 3.5s ease-in-out infinite; }
        .float-bob-slow { animation: bob 4.5s ease-in-out 0.8s infinite; }

        .home-shell {
          width: 100%;
          min-height: 100vh;
          background: #efe4cd;
          font-family: 'Nunito', sans-serif;
          color: #1a1a1a;
        }
        .home-inner {
          max-width: 1360px;
          margin: 0 auto;
        }

        /* Nav link hover */
        .nav-link {
          text-decoration: none; color: #7a6d5a; font-size: 13px; font-weight: 700;
          padding-bottom: 6px; position: relative; letter-spacing: 0.01em;
          transition: color 0.2s;
        }
        .nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          width: 0; height: 2px; background: #cb4a2b;
          transition: width 0.25s ease;
        }
        .nav-link:hover::after { width: 100%; }
        .nav-link:hover { color: #1A1A1A; }
        .nav-link.active { color: #1A1A1A; }
        .nav-link.active::after { width: 100%; background: #cb4a2b; }

        .nav-icon-btn {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          border: 1px solid #dfceb0;
          background: #f1e7d2;
          color: #8f7e67;
          font-size: 13px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, border-color 0.2s, transform 0.2s;
        }
        .nav-icon-btn:hover {
          background: #fff7e8;
          border-color: #ccb48d;
          transform: translateY(-1px);
        }
        .nav-icon-svg {
          width: 15px;
          height: 15px;
          stroke: currentColor;
          fill: none;
          stroke-width: 1.9;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .nav-icon-btn.profile {
          background: #e6d0a8;
          border-color: #e6d0a8;
          color: #8f6e42;
        }
        .notif-wrap {
          position: relative;
          display: inline-flex;
        }
        .notif-dot {
          position: absolute;
          right: -3px;
          top: -3px;
          min-width: 14px;
          height: 14px;
          padding: 0 3px;
          border-radius: 999px;
          background: #cb4a2b;
          color: #fff;
          font-size: 9px;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
          border: 1.5px solid #efe4cd;
        }

        /* Button transitions */
        .btn-primary {
          display: inline-block; padding: 9px 24px;
          border: 1.5px solid #1A1A1A; border-radius: 8px;
          font-size: 14px; font-weight: 600; color: #1A1A1A;
          text-decoration: none; transition: background 0.2s, color 0.2s;
        }
        .btn-primary:hover { background: #1A1A1A; color: #FDF0D5; }

        .btn-cta {
          display: inline-block; padding: 9px 24px;
          background: #C23B22; border-radius: 8px;
          font-size: 14px; font-weight: 700; color: #fff;
          text-decoration: none; transition: background 0.2s, transform 0.15s;
        }
        .btn-cta:hover { background: #A53019; transform: translateY(-1px); }

        .btn-hero-primary {
          display: inline-block; padding: 14px 28px;
          background: #cb4a2b; color: #fff;
          border-radius: 8px; font-weight: 800; font-size: 14px;
          text-decoration: none; transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
        }
        .btn-hero-primary:hover {
          background: #A53019; transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(194,59,34,0.35);
        }

        .btn-hero-secondary {
          display: inline-block; padding: 14px 28px;
          border: 1.5px solid #5e5446; color: #1A1A1A;
          border-radius: 8px; font-weight: 600; font-size: 15px;
          text-decoration: none; background: transparent;
          transition: background 0.2s, color 0.2s;
        }
        .btn-hero-secondary:hover { background: #1A1A1A; color: #FDF0D5; }

        .hero-image-wrap {
          border-radius: 16px;
          overflow: hidden;
          height: 540px;
          width: 100%;
          border: 1px solid #e0cfb2;
          box-shadow: 0 12px 34px rgba(0,0,0,0.1);
        }

        /* Recipe card hover */
        .recipe-card {
          background: #fff; border-radius: 12px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07);
          overflow: hidden; cursor: pointer;
          display: block; text-decoration: none; color: inherit;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .recipe-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(0,0,0,0.13);
        }
        .recipe-card .recipe-img {
          width: 100%; height: 100%; object-fit: cover; display: block;
          transition: transform 0.4s ease;
        }
        .recipe-card:hover .recipe-img { transform: scale(1.04); }

        /* Category tile hover */
        .cat-tile {
          position: relative; border-radius: 12px; overflow: hidden; cursor: pointer;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .cat-tile:hover { transform: translateY(-3px); box-shadow: 0 8px 24px rgba(0,0,0,0.25); }
        .cat-tile img { transition: transform 0.4s ease; }
        .cat-tile:hover img { transform: scale(1.05); }

        /* Arrow button in category tiles */
        .cat-arrow-btn {
          position: absolute; bottom: 12px; right: 12px;
          width: 28px; height: 28px; border-radius: 50%;
          background: rgba(255,255,255,0.2); border: none;
          color: #fff; cursor: pointer; font-size: 13px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, transform 0.2s;
        }
        .cat-arrow-btn-lg {
          position: absolute; bottom: 16px; right: 16px;
          width: 32px; height: 32px; border-radius: 50%;
          background: rgba(255,255,255,0.2); border: none;
          color: #fff; cursor: pointer; font-size: 14px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, transform 0.2s;
        }
        .cat-tile:hover .cat-arrow-btn,
        .cat-tile:hover .cat-arrow-btn-lg {
          background: #C23B22; transform: translateX(2px);
        }

        /* Bookmark button */
        .bookmark-btn {
          position: absolute; top: 10px; right: 10px;
          width: 32px; height: 32px; border-radius: 50%;
          background: #fff; border: none; cursor: pointer;
          display: flex; align-items: center; justify-content: center; font-size: 14px;
          transition: transform 0.2s, background 0.2s;
        }
        .bookmark-btn:hover { transform: scale(1.15); background: #FDF0D5; }

        /* View All button */
        .btn-view-all {
          padding: 10px 20px; border: 1.5px solid #C23B22; border-radius: 8px;
          background: transparent; color: #C23B22; font-size: 14px;
          font-weight: 600; cursor: pointer; font-family: 'Nunito', sans-serif;
          transition: background 0.2s, color 0.2s;
        }
        .btn-view-all:hover { background: #C23B22; color: #fff; }

        /* View Recipe button */
        .btn-view-recipe {
          position: absolute; bottom: 10px; right: 10px;
          background: #C23B22; color: #fff; border: none;
          padding: 6px 12px; border-radius: 6px;
          font-size: 11px; font-weight: 700; cursor: pointer;
          font-family: 'Nunito', sans-serif; letter-spacing: 0.04em;
          transition: background 0.2s, transform 0.15s;
        }
        .btn-view-recipe:hover { background: #A53019; transform: translateY(-1px); }

        /* Nav/pagination arrow buttons */
        .nav-arrow-btn {
          width: 32px; height: 32px; border-radius: 50%;
          border: 1.5px solid #C23B22; background: transparent;
          cursor: pointer; font-size: 14px; color: #C23B22;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, color 0.2s, transform 0.15s;
        }
        .nav-arrow-btn:hover { background: #C23B22; color: #fff; transform: scale(1.08); }

        /* Recently added card */
        .recent-card {
          background: #fff; border-radius: 12px;
          box-shadow: 0 2px 12px rgba(0,0,0,0.07); overflow: hidden;
          display: block; text-decoration: none; color: inherit;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }
        .recent-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 28px rgba(0,0,0,0.13);
        }
        .recent-card .recent-img { transition: transform 0.4s ease; }
        .recent-card:hover .recent-img { transform: scale(1.04); }

        /* Footer stat badges */
        .footer-stat {
          background: #2A2A2A; border: 1px solid #333; border-radius: 999px;
          padding: 5px 12px; font-size: 12px; color: #AAAAAA; font-weight: 600;
          transition: border-color 0.2s, color 0.2s;
        }
        .footer-stat:hover { border-color: #C23B22; color: #fff; }
      `}</style>

      <div className="home-shell">
      <div className="home-inner">

        {/* Navbar */}
        <nav style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '16px 24px', backgroundColor: '#efe4cd', borderBottom: '1px solid #e1d3ba',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '22px', height: '22px', color: '#1A1A1A' }}>
              <path d="M4.5 10.5h15l-1.5 8h-12z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M8 6.5v2.2M12 5v3.7M16 6.5v2.2" fill="none" stroke="#cb4a2b" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '30px', letterSpacing: '-0.02em', lineHeight: 1 }}>
              <span style={{ color: '#1A1A1A' }}>Flavour</span>
              <span style={{ color: '#cb4a2b' }}>Nest</span>
            </span>
          </div>

          <div style={{ display: 'flex', gap: '30px', alignItems: 'center', marginLeft: '56px', marginRight: 'auto' }}>
            <Link to="/home" className="nav-link active">Home</Link>
            <Link to="/recipes" className="nav-link">Recipes</Link>
            <Link to="/chefs" className="nav-link">Chefs</Link>
            <a href="#" className="nav-link">About</a>
          </div>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button className="nav-icon-btn" aria-label="Search">
              <svg viewBox="0 0 24 24" className="nav-icon-svg" aria-hidden="true">
                <circle cx="11" cy="11" r="6.5" />
                <path d="M16 16L21 21" />
              </svg>
            </button>
            <div className="notif-wrap">
              <Link to="/saved" className="nav-icon-btn" aria-label="Saved recipes">
                <svg viewBox="0 0 24 24" className="nav-icon-svg" aria-hidden="true">
                  <path d="M7 4.5h10a1 1 0 0 1 1 1V20l-6-3.7L6 20V5.5a1 1 0 0 1 1-1z" />
                </svg>
              </Link>
              <span className="notif-dot">{savedIds.length}</span>
            </div>
            <Link to="/profile" className="nav-icon-btn profile" aria-label="Profile">
              <svg viewBox="0 0 24 24" className="nav-icon-svg" aria-hidden="true">
                <circle cx="12" cy="8.2" r="3.2" />
                <path d="M5.5 19.5c1.6-3 4-4.5 6.5-4.5s4.9 1.5 6.5 4.5" />
              </svg>
            </Link>
          </div>
        </nav>

        {/* Hero */}
        <section style={{
          display: 'flex', alignItems: 'center',
          padding: '14px 24px 16px',
          gap: '64px', minHeight: 'calc(100vh - 70px - 44px)', justifyContent: 'space-between',
        }}>

          {/* Left */}
          <div className="hero-left" style={{ flex: '0 0 47%', display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              border: '1.5px solid #dbc7a6', borderRadius: '999px', background: '#f2e7d2',
              padding: '6px 14px', marginBottom: '24px',
              fontSize: '10px', fontWeight: 800, letterSpacing: '0.12em', color: '#8a7152'
            }}>
              <span style={{ color: '#cb4a2b' }}>•</span> TRENDING TODAY
            </div>

            {/* Headline */}
            <h1 style={{
              fontFamily: 'Fraunces, serif', fontWeight: 700, textAlign: 'left',
              fontSize: '64px', lineHeight: 1.02, color: '#1A1A1A',
              marginBottom: '16px', letterSpacing: '-0.02em'
            }}>
              Where Chefs <em style={{ color: '#cb4a2b', fontStyle: 'italic' }}>Share,</em>
              <br />Food Lovers
              <br />Discover
            </h1>

            {/* Subtext */}
            <p style={{
              fontSize: '21px', color: '#8a7d6b', lineHeight: 1.45, textAlign: 'left',
              marginBottom: '32px', maxWidth: '530px', fontFamily: 'Nunito, sans-serif', fontWeight: 500
            }}>
              Discover thousands of authentic recipes crafted by world-class chefs and passionate home cooks — all in one beautiful platform.
            </p>

            {/* Buttons */}
            <div style={{ display: 'flex', gap: '12px', marginBottom: '30px' }}>
              <Link to="/recipes" className="btn-hero-primary">Start Exploring</Link>
              <a href="#" className="btn-hero-secondary">Learn More</a>
            </div>

            {/* Stats */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0' }}>
              {[['500+', 'Recipes'], ['200+', 'Chefs'], ['50k+', 'Users']].map(([num, label], i) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center' }}>
                  <div style={{ paddingRight: i < 2 ? '38px' : '0' }}>
                    <div style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '42px', color: '#1A1A1A', lineHeight: 1 }}>{num}</div>
                    <div style={{ fontSize: '13px', color: '#8f7f6a', marginTop: '6px' }}>{label}</div>
                  </div>
                  {i < 2 && <div style={{ width: '1px', height: '44px', backgroundColor: '#d8c6a8', marginRight: '38px' }} />}
                </div>
              ))}
            </div>
          </div>

          {/* Right - Image */}
          <div className="hero-right" style={{ flex: '0 0 43%', position: 'relative' }}>
            {/* Main image */}
            <div className="hero-image-wrap">
              <img
                src="https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900&q=80"
                alt="Gourmet food"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', transition: 'transform 0.5s ease' }}
                onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
                onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>

            {/* Chef Portal Float */}
            <div className="float-bob" style={{
              position: 'absolute', top: '122px', left: '-36px',
              backgroundColor: '#fff', borderRadius: '14px',
              padding: '10px 16px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.14)',
              display: 'flex', alignItems: 'center', gap: '12px',
              minWidth: '186px',
              border: '1px solid #eee3d1'
            }}>
              <div style={{
                width: '34px', height: '34px', backgroundColor: '#fff3e5',
                borderRadius: '50%', display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: '15px', flexShrink: 0, color: '#cb4a2b'
              }}>⌂</div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '14px', color: '#1A1A1A' }}>Chef Portal</div>
                <div style={{ fontSize: '12px', color: '#888', marginTop: '1px' }}>Share your creations</div>
              </div>
            </div>

            {/* Recipes Saved Float */}
            <div className="float-bob-slow" style={{
              position: 'absolute', bottom: '90px', right: '8px',
              backgroundColor: '#fff', borderRadius: '14px',
              padding: '12px 16px',
              boxShadow: '0 6px 20px rgba(0,0,0,0.12)',
              display: 'flex', alignItems: 'center', gap: '12px'
            }}>
              <span style={{ fontSize: '16px', color: '#6f7c6c' }}>◫</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: '21px', color: '#1A1A1A', lineHeight: 1.1 }}>2,847</div>
                <div style={{ fontSize: '12px', color: '#888' }}>Recipes saved</div>
              </div>
            </div>

            {/* Recipe Card */}
            <div style={{
              position: 'absolute', bottom: '14px', left: '14px',
              backgroundColor: 'rgba(20,20,20,0.80)', borderRadius: '14px',
              padding: '12px 18px', backdropFilter: 'blur(8px)',
              maxWidth: '260px'
            }}>
              <div style={{ color: '#cb4a2b', fontSize: '11px', marginBottom: '6px' }}>✦ ✦ ✦ 4.9</div>
              <div style={{ color: '#fff', fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>Gourmet Pasta Carbonara</div>
              <div style={{ color: '#bbb', fontSize: '12px' }}>Chef Elena Bianchi · Italian</div>
            </div>
          </div>
        </section>
      </div>

        {/* Marquee */}
        <div className="marquee-wrap">
          <div className="marquee-track">
            {tags.map((tag, i) => (
              <span key={i} style={{
                color: tag === '✦' ? '#C23B22' : '#fff',
                fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em'
              }}>{tag}</span>
            ))}
          </div>
        </div>

        {/* Popular Recipes Section */}
        <section style={{ padding: '48px 56px' }}>
          {/* Header */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '28px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: '#C23B22', marginBottom: '6px' }}>
                ✦ OUR COLLECTION
              </div>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '36px', color: '#1A1A1A' }}>
                Popular Recipes
              </h2>
            </div>
            <button className="btn-view-all">View All →</button>
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px' }}>
            {[
              { id: 'classic-margherita-pizza', title: 'Classic Margherita Pizza', chef: 'Chef Marco Rossi', initials: 'MR', time: '35 min', difficulty: 'EASY', diffColor: '#3D6B4F', rating: 4, reviews: 128, img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600&q=80' },
              { id: 'creamy-pasta-carbonara', title: 'Creamy Pasta Carbonara', chef: 'Chef Yuki Tanaka', initials: 'YT', time: '25 min', difficulty: 'EASY', diffColor: '#3D6B4F', rating: 5, reviews: 214, img: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600&q=80' },
              { id: 'teriyaki-salmon-bowl', title: 'Teriyaki Salmon Bowl', chef: 'Chef Yuki Tanaka', initials: 'YT', time: '30 min', difficulty: 'MEDIUM', diffColor: '#C23B22', rating: 4, reviews: 97, img: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80' },
              { id: 'beef-tacos-al-pastor', title: 'Beef Tacos Al Pastor', chef: 'Chef Carlos Mendez', initials: 'CM', time: '45 min', difficulty: 'MEDIUM', diffColor: '#C23B22', rating: 5, reviews: 183, img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80' },
              { id: 'vegan-mushroom-risotto', title: 'Vegan Mushroom Risotto', chef: 'Chef Amara Osei', initials: 'AO', time: '50 min', difficulty: 'HARD', diffColor: '#1A1A1A', rating: 4, reviews: 76, img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=600&q=80' },
              { id: 'french-onion-soup', title: 'French Onion Soup', chef: 'Chef Pierre Dupont', initials: 'PD', time: '60 min', difficulty: 'HARD', diffColor: '#1A1A1A', rating: 4, reviews: 142, img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=600&q=80' },
            ].map((recipe, i) => (
              <Link to={`/recipes/${recipe.id}`} key={recipe.id || i} className="recipe-card">
                {/* Image */}
                <div style={{ position: 'relative', height: '220px', overflow: 'hidden' }}>
                  <img src={recipe.img} alt={recipe.title} className="recipe-img" />
                  <div style={{
                    position: 'absolute', top: '12px', left: '12px',
                    backgroundColor: '#C23B22', color: '#fff',
                    fontSize: '10px', fontWeight: 700, letterSpacing: '0.08em',
                    padding: '4px 10px', borderRadius: '4px'
                  }}>RECIPE</div>
                  <button className="bookmark-btn">🔖</button>
                </div>

                {/* Content */}
                <div style={{ padding: '16px' }}>
                  <h3 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '16px', color: '#1A1A1A', marginBottom: '8px' }}>
                    {recipe.title}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                    <div style={{
                      width: '24px', height: '24px', borderRadius: '50%',
                      backgroundColor: '#C23B22', color: '#fff',
                      fontSize: '10px', fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>{recipe.initials}</div>
                    <span style={{ fontSize: '13px', color: '#666' }}>{recipe.chef}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                    <span style={{ fontSize: '12px', color: '#888' }}>⏱ {recipe.time}</span>
                    <span style={{
                      fontSize: '11px', fontWeight: 700, letterSpacing: '0.06em',
                      color: '#fff', backgroundColor: recipe.diffColor,
                      padding: '3px 10px', borderRadius: '999px'
                    }}>{recipe.difficulty}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {[1,2,3,4,5].map(s => (
                        <span key={s} style={{ color: s <= recipe.rating ? '#F5C842' : '#ddd', fontSize: '13px' }}>★</span>
                      ))}
                      <span style={{ fontSize: '12px', color: '#888', marginLeft: '4px' }}>({recipe.reviews})</span>
                    </div>
                    <button style={{
                      width: '28px', height: '28px', borderRadius: '50%',
                      border: '1px solid #F0E0BC', backgroundColor: '#fff',
                      cursor: 'pointer', fontSize: '13px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      transition: 'transform 0.2s, background 0.2s'
                    }}
                      onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.15)'; e.currentTarget.style.background = '#FDF0D5'; }}
                      onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.background = '#fff'; }}
                    >🔖</button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Browse by Category Section */}
        <section style={{ backgroundColor: '#111', padding: '56px 0' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '6px',
              border: '1px solid #444', borderRadius: '999px',
              padding: '5px 16px', marginBottom: '16px',
              fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: '#fff'
            }}>
              <span style={{ color: '#C23B22' }}>●</span> EXPLORE
            </div>
            <h2 style={{
              fontFamily: 'Fraunces, serif', fontWeight: 700,
              fontSize: '36px', color: '#fff', marginBottom: '8px'
            }}>Browse by Category</h2>
            <p style={{ fontSize: '14px', color: '#888' }}>Find your perfect dish by cuisine style</p>
          </div>

          <div style={{ padding: '0 32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 0.7fr 0.7fr', gap: '8px', marginBottom: '8px' }}>
              <div className="cat-tile" style={{ gridRow: 'span 2', height: '420px' }}>
                <img src="https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=600&q=80"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} alt="Italian" />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', bottom: '16px', left: '16px' }}>
                  <div style={{ color: '#fff', fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '22px' }}>Italian</div>
                  <div style={{ color: '#bbb', fontSize: '12px' }}>142 recipes</div>
                </div>
                <button className="cat-arrow-btn-lg">→</button>
              </div>

              {[
                { name: 'Asian', img: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=500&q=80' },
                { name: 'Mexican', img: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=500&q=80' },
                { name: 'Desserts', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=500&q=80' },
                { name: 'Breakfast', img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?w=500&q=80' },
              ].map((cat) => (
                <div key={cat.name} className="cat-tile" style={{ height: '206px' }}>
                  <img src={cat.img} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} alt={cat.name} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', bottom: '12px', left: '14px' }}>
                    <div style={{ color: '#fff', fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '18px' }}>{cat.name}</div>
                  </div>
                  <button className="cat-arrow-btn">→</button>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px' }}>
              {[
                { name: 'Vegan', img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80' },
                { name: 'Seafood', img: 'https://images.unsplash.com/photo-1534482421-64566f976cfa?w=500&q=80' },
                { name: 'Grilled', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=500&q=80' },
              ].map((cat) => (
                <div key={cat.name} className="cat-tile" style={{ height: '180px' }}>
                  <img src={cat.img} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} alt={cat.name} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 60%)' }} />
                  <div style={{ position: 'absolute', bottom: '12px', left: '14px' }}>
                    <div style={{ color: '#fff', fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '18px' }}>{cat.name}</div>
                  </div>
                  <button className="cat-arrow-btn">→</button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Recently Added Section */}
        <section style={{ minHeight: '100vh', padding: '48px 56px', backgroundColor: '#FDF0D5' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '24px' }}>
            <div>
              <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: '#C23B22', marginBottom: '6px' }}>
                JUST UPLOADED
              </div>
              <h2 style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '32px', color: '#1A1A1A' }}>
                Recently Added
              </h2>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <button className="nav-arrow-btn">←</button>
              <button className="nav-arrow-btn">→</button>
              <span style={{ fontSize: '14px', fontWeight: 600, color: '#1A1A1A' }}>View All →</span>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '40px' }}>
            {[
              { id: 'roasted-garlic-tomato-soup', tag: 'SOUP', tagColor: '#3D6B4F', title: 'Roasted Garlic Tomato Soup', desc: 'A rich, slow-roasted soup with fresh garden tomatoes and herbs.', time: '40 min', difficulty: 'EASY', chef: 'Sophie Laurent', initials: 'SL', date: 'Feb 28, 2026', rating: 4.7, img: 'https://images.unsplash.com/photo-1547592180-85f173990554?w=500&q=80' },
              { id: 'spiced-lamb-kofta-wraps', tag: 'MEAT', tagColor: '#8B4513', title: 'Spiced Lamb Kofta Wraps', desc: 'Middle Eastern spiced minced lamb with tzatziki and warm flatbread.', time: '45 min', difficulty: 'EASY', chef: 'Omar Hassan', initials: 'OH', date: 'Feb 26, 2026', rating: 4.8, img: 'https://images.unsplash.com/photo-1529042410759-befb1204b468?w=500&q=80' },
              { id: 'coconut-mango-chia-pudding', tag: 'DESSERT', tagColor: '#C23B22', title: 'Coconut Mango Chia Pudding', desc: 'Tropical overnight chia pudding with fresh mango and coconut milk.', time: '10 min', difficulty: 'EASY', chef: 'Mei Lin', initials: 'ML', date: 'Feb 24, 2026', rating: 4.9, img: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500&q=80' },
              { id: 'charred-broccoli-grain-bowl', tag: 'VEGAN', tagColor: '#3D6B4F', title: 'Charred Broccoli Grain Bowl', desc: 'Roasted broccoli over farro with lemon tahini dressing and seeds.', time: '30 min', difficulty: 'EASY', chef: 'Amara Osei', initials: 'AO', date: 'Feb 22, 2026', rating: 4.5, img: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&q=80' },
            ].map((recipe, i) => (
              <Link to={`/recipes/${recipe.id}`} key={recipe.id || i} className="recent-card">
                <div style={{ padding: '20px 22px 20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{
                      backgroundColor: recipe.tagColor, color: '#fff',
                      fontSize: '10px', fontWeight: 700, letterSpacing: '0.06em',
                      padding: '3px 10px', borderRadius: '999px'
                    }}>{recipe.tag}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ color: '#F5C842', fontSize: '12px' }}>★★★★★</span>
                      <span style={{ fontSize: '12px', color: '#888' }}>{recipe.rating}</span>
                    </div>
                  </div>
                  <h3 style={{ fontFamily: 'Fraunces, serif', textAlign: 'left', fontWeight: 700, fontSize: '15px', color: '#1A1A1A', marginBottom: '6px', lineHeight: 1.3 }}>
                    {recipe.title}
                  </h3>
                  <p style={{ fontSize: '12px', color: '#888', textAlign: 'left', lineHeight: 1.5, marginBottom: '14px' }}>
                    {recipe.desc}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
                    <span style={{ fontSize: '12px', color: '#888' }}>⏱ {recipe.time}</span>
                    <span style={{
                      fontSize: '10px', fontWeight: 700, color: '#3D6B4F',
                      backgroundColor: '#E8F5EE', padding: '2px 8px', borderRadius: '999px'
                    }}>{recipe.difficulty}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{
                      width: '24px', height: '24px', borderRadius: '50%',
                      backgroundColor: '#C23B22', color: '#fff',
                      fontSize: '9px', fontWeight: 700,
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>{recipe.initials}</div>
                    <span style={{ fontSize: '12px', color: '#666' }}>{recipe.chef}</span>
                  </div>
                </div>

                <div style={{ position: 'relative', height: '340px', overflow: 'hidden' }}>
                  <img src={recipe.img} alt={recipe.title} className="recent-img"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.6) 0%, transparent 50%)' }} />
                  <div style={{ position: 'absolute', bottom: '12px', left: '12px', display: 'flex', alignItems: 'center', gap: '5px' }}>
                    <span style={{ fontSize: '11px', color: '#ddd' }}>📅 {recipe.date}</span>
                  </div>
                  <button className="btn-view-recipe">VIEW RECIPE</button>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ===================== FOOTER ===================== */}
        <footer style={{ backgroundColor: '#1C1C1C', fontFamily: 'Nunito, sans-serif', color: '#CCCCCC', paddingTop: '56px', width: '100%' }}>

          {/* Main Grid */}
          <div style={{ maxWidth: '1500px', margin: '0 auto', padding: '0 56px 48px', display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.6fr', gap: '48px' }}>

            {/* Brand Column */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <svg viewBox="0 0 24 24" aria-hidden="true" style={{ width: '24px', height: '24px', color: '#fff' }}>
                  <path d="M4.5 10.5h15l-1.5 8h-12z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M8 6.5v2.2M12 5v3.7M16 6.5v2.2" fill="none" stroke="#cb4a2b" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
                <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '22px', letterSpacing: '-0.02em', color: '#FFFFFF' }}>
                  Flavour<span style={{ color: '#C23B22' }}>Nest</span>
                </span>
              </div>
              <p style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em', textAlign: 'left', textTransform: 'uppercase', color: '#777', marginBottom: '16px' }}>Recipe & Chef Portal</p>
              <p style={{ fontSize: '14px', lineHeight: 1.7, color: '#999', marginBottom: '24px', textAlign: 'left', maxWidth: '220px' }}>
                FlavourNest is your home for discovering, saving, and sharing the world's best recipes — crafted by passionate chefs and home cooks.
              </p>
              <div style={{ width: '40px', height: '2px', backgroundColor: '#C23B22', borderRadius: '2px', marginBottom: '20px' }} />
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {['1,200+ Recipes', '160+ Chefs', '4k+ Nutrient'].map((stat) => (
                  <span key={stat} className="footer-stat">{stat}</span>
                ))}
              </div>
            </div>

            {/* Navigation Column */}
            <div>
              <p style={{ fontSize: '11px', textAlign: 'left', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: '16px' }}>Navigation</p>
              <div style={{ width: '24px', height: '1px', backgroundColor: '#C23B22', marginBottom: '20px' }} />
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['Home', 'Recipes', 'Chefs', 'Blog', 'About'].map((item) => (
                  <li key={item}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#999', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                      onMouseLeave={e => e.currentTarget.style.color = '#999'}
                    >
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#C23B22', display: 'inline-block', flexShrink: 0 }} />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Account Column */}
            <div>
              <p style={{ fontSize: '11px', fontWeight: 700, textAlign: 'left', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: '16px' }}>Account</p>
              <div style={{ width: '24px', height: '1px', backgroundColor: '#C23B22', marginBottom: '20px' }} />
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {['Sign In', 'Create Account', 'My Profile', 'Saved Recipes', 'Chef Portal'].map((item) => (
                  <li key={item}>
                    <a href="#" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: '#999', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#FFFFFF'}
                      onMouseLeave={e => e.currentTarget.style.color = '#999'}
                    >
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', backgroundColor: '#C23B22', display: 'inline-block', flexShrink: 0 }} />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stay Connected Column */}
            <div>
              <p style={{ fontSize: '11px', fontWeight: 700, textAlign: 'left', letterSpacing: '0.14em', textTransform: 'uppercase', color: '#FFFFFF', marginBottom: '16px' }}>Stay Connected</p>
              <div style={{ width: '24px', height: '1px', backgroundColor: '#C23B22', marginBottom: '20px' }} />

              <p style={{ fontSize: '12px', color: '#777',textAlign: 'left', marginBottom: '10px' }}>Follow us on</p>
              <div style={{ display: 'flex', gap: '8px', marginBottom: '28px' }}>
                {['IG', 'TW', 'FB', 'TT', 'YT'].map((s) => (
                  <a key={s} href="#"
                    style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: '#2A2A2A', border: '1px solid #333', color: '#AAAAAA', fontSize: '11px', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', textDecoration: 'none', transition: 'background 0.2s, color 0.2s, border-color 0.2s, transform 0.15s' }}
                    onMouseEnter={e => { e.currentTarget.style.backgroundColor = '#C23B22'; e.currentTarget.style.color = '#FFF'; e.currentTarget.style.borderColor = '#C23B22'; e.currentTarget.style.transform = 'translateY(-2px)'; }}
                    onMouseLeave={e => { e.currentTarget.style.backgroundColor = '#2A2A2A'; e.currentTarget.style.color = '#AAAAAA'; e.currentTarget.style.borderColor = '#333'; e.currentTarget.style.transform = 'translateY(0)'; }}
                  >
                    {s}
                  </a>
                ))}
              </div>

              <p style={{ fontSize: '14px', fontWeight: 700,textAlign: 'left', color: '#FFFFFF', marginBottom: '6px' }}>Get weekly recipe picks in your inbox</p>
              <p style={{ fontSize: '12px', color: '#777', textAlign: 'left',marginBottom: '14px', fontStyle: 'italic' }}>No spam. Unsubscribe anytime.</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{ backgroundColor: '#2A2A2A', border: '1px solid #3A3A3A', borderRadius: '8px', padding: '10px 14px', fontFamily: 'Nunito, sans-serif', fontSize: '13px', color: '#CCCCCC', outline: 'none', width: '100%', transition: 'border-color 0.2s' }}
                  onFocus={e => e.target.style.borderColor = '#C23B22'}
                  onBlur={e => e.target.style.borderColor = '#3A3A3A'}
                />
                <button
                  onClick={handleSubscribe}
                  style={{ backgroundColor: subscribed ? '#3D6B4F' : '#C23B22', color: '#FFFFFF', border: 'none', borderRadius: '8px', padding: '11px 16px', fontFamily: 'Nunito, sans-serif', fontSize: '13px', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', cursor: 'pointer', width: '100%', transition: 'background 0.2s, transform 0.15s' }}
                  onMouseEnter={e => { if (!subscribed) { e.currentTarget.style.backgroundColor = '#A53019'; e.currentTarget.style.transform = 'translateY(-1px)'; } }}
                  onMouseLeave={e => { if (!subscribed) { e.currentTarget.style.backgroundColor = '#C23B22'; e.currentTarget.style.transform = 'translateY(0)'; } }}
                >
                  {subscribed ? '✓ Subscribed!' : 'Subscribe'}
                </button>
              </div>
            </div>

          </div>

          {/* Bottom Bar */}
          <div style={{ borderTop: '1px solid #2A2A2A' }}>
            <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '20px 56px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <p style={{ fontSize: '12px', color: '#555' }}>© 2025 FlavourNest. All rights reserved.</p>
                <div style={{ display: 'flex', gap: '20px', marginTop: '6px' }}>
                  {['Privacy Policy', 'Terms of Service'].map((link) => (
                    <a key={link} href="#" style={{ fontSize: '11px', color: '#555', textDecoration: 'none', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#CCCCCC'}
                      onMouseLeave={e => e.currentTarget.style.color = '#555'}
                    >{link}</a>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: '12px', color: '#555' }}>
                ✦ Crafted with passion for food lovers <span style={{ color: '#C23B22' }}>✦</span>
              </p>
              <p style={{ fontSize: '12px', color: '#555' }}>v1.0.0 — FlavourNest</p>
            </div>
          </div>

        </footer>
        {/* ================== END FOOTER ================== */}

      </div>
    </>
  );
}