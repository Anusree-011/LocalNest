import { mockNews } from '../data/mockNews';

// GET /api/news?town=Kanhangad&tag=Civic%20Alert
export async function getNews({ town = '', tag = '', pinnedOnly = false } = {}) {
  return [...mockNews]
    .filter((item) => {
      if (town && item.town.toLowerCase() !== town.toLowerCase()) return false;
      if (tag && item.tag !== tag) return false;
      if (pinnedOnly && !item.isPinned) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
}
