export const categories = [
  'إلكترونيات',
  'إكسسوارات',
  'كتب وأدوات مكتبية',
  'حقائب',
  'مفاتيح وبطاقات',
  'ملابس',
  'أخرى'
];
// Each building lists its floors as [floor name, room prefix]. A floor without a prefix
// has no classrooms (e.g. the central library), so only the floor itself can be chosen.
const roomFloors = [
  ['الدور الأرضي', 'L0'],
  ['الدور الأول', 'H1'],
  ['الدور الثاني', 'H2']
];
export const buildings = {
  'كلية الحاسبات وتقنية المعلومات': roomFloors,
  'كلية الهندسة': roomFloors,
  'كلية العلوم': roomFloors,
  'المكتبة المركزية': [['الدور الأرضي'], ['الدور الأول'], ['الدور الثاني']],
  'مركز الطلاب': [],
  'الصالة الرياضية': [],
  'مقهى الجامعة': [],
  'مواقف السيارات': [],
  'مبنى الإدارة': []
};
export const locations = Object.keys(buildings);
export const floorsOf = building => (buildings[building] || []).map(([name]) => name);
export const ROOMS_PER_FLOOR = 20;
export function spotsOf(building, floor) {
  const prefix = (buildings[building] || []).find(([name]) => name === floor)?.[1];
  if (!prefix) return [];
  return [
    'الممرات',
    'المصلى',
    ...Array.from({ length: ROOMS_PER_FLOOR }, (_, n) => `${prefix}-${n + 1}`)
  ];
}
const isRoom = spot => /^[A-Z]\d-\d+$/.test(spot || '');
export const spotLabel = spot => (isRoom(spot) ? 'قاعة ' + spot : spot || '');
// Floor and spot only, e.g. "الدور الأرضي · قاعة L0-5".
export const innerPlace = item => [item.floor, spotLabel(item.spot)].filter(Boolean).join(' · ');
export const placeLabel = item => [item.location, innerPlace(item)].filter(Boolean).join(' · ');
export const localUser = 'campus-demo-user';
export const asset = path => import.meta.env.BASE_URL + path;
export const statusOf = item => (item.status === 'Returned' ? 'Returned' : item.type);
export function statistics(items) {
  return {
    total: items.length,
    lost: items.filter(i => statusOf(i) === 'Lost').length,
    found: items.filter(i => statusOf(i) === 'Found').length,
    returned: items.filter(i => statusOf(i) === 'Returned').length
  };
}
export function filterItems(items, f) {
  return items
    .filter(
      i =>
        (!f.q || [i.title, i.description, i.floor, i.spot].join(' ').toLowerCase().includes(f.q.toLowerCase())) &&
        (!f.status || statusOf(i) === f.status) &&
        (!f.category || i.category === f.category) &&
        (!f.location || i.location === f.location) &&
        (!f.date || i.date >= f.date)
    )
    .sort((a, b) =>
      f.sort === 'oldest'
        ? a.createdAt.localeCompare(b.createdAt)
        : b.createdAt.localeCompare(a.createdAt)
    );
}

export const statusLabel = status =>
  ({ Lost: 'مفقود', Found: 'موجود', Returned: 'مسترد' })[status] || status;
