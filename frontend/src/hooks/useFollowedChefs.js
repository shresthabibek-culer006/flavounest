import { useEffect, useMemo, useState } from 'react';

const STORAGE_KEY = 'followedChefIds';

export function useFollowedChefs() {
  const [followedIds, setFollowedIds] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed)) setFollowedIds(parsed);
    } catch {
      setFollowedIds([]);
    }
  }, []);

  const persist = (ids) => {
    setFollowedIds(ids);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  };

  const isFollowed = (chefId) => followedIds.includes(chefId);

  const toggleFollow = (chefId) => {
    if (!chefId) return;
    if (followedIds.includes(chefId)) {
      persist(followedIds.filter((id) => id !== chefId));
    } else {
      persist([...followedIds, chefId]);
    }
  };

  return useMemo(
    () => ({ followedIds, isFollowed, toggleFollow }),
    [followedIds]
  );
}

