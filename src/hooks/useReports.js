import { useState, useEffect } from 'react';
const KEY = 'findmycampus-reports-ar-v3';
// Earlier versions stored demo reports whose images no longer exist; drop them.
const OLD_KEYS = ['findmycampus-reports-ar-v1', 'findmycampus-reports-ar-v2'];
// Load once from storage; fetch demonstration data only on first visit.
export function useReports() {
  const [items, setItems] = useState([]),
    [loading, setLoading] = useState(true),
    [warning, setWarning] = useState('');
  useEffect(() => {
    let active = true;
    async function load() {
      try {
        OLD_KEYS.forEach(k => localStorage.removeItem(k));
        const saved = localStorage.getItem(KEY);
        if (saved !== null) {
          const parsed = JSON.parse(saved);
          if (
            !Array.isArray(parsed) ||
            parsed.some(i => !i.id || !i.title || !i.createdAt || typeof i.image !== 'string')
          )
            throw Error('Invalid saved reports');
          if (active) {
            setItems(parsed);
            setLoading(false);
          }
          return;
        }
      } catch {
        if (active)
          setWarning('تعذرت قراءة البيانات المحفوظة. ستبدأ القائمة فارغة ويستبدلها الحفظ التالي.');
        if (active) setLoading(false);
        return;
      }
      try {
        const response = await fetch(import.meta.env.BASE_URL + 'data/items.json');
        if (!response.ok) throw Error();
        const data = await response.json();
        if (active) {
          setItems(data);
          try {
            localStorage.setItem(KEY, JSON.stringify(data));
          } catch {
            setWarning('التخزين غير متاح، قد لا تحفظ التغييرات.');
          }
        }
      } catch {
        if (active) setWarning('تعذر تحميل البيانات التجريبية، يمكنك إضافة بلاغ.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);
  function save(next) {
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
      setItems(next);
      return true;
    } catch {
      setWarning('لم يتم الحفظ: مساحة المتصفح ممتلئة أو غير متاحة. جرّب صورة أصغر.');
      return false;
    }
  }
  return { items, loading, warning, save };
}
