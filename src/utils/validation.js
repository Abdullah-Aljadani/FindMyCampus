export const today = () => {
  const d = new Date();
  return [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, '0'),
    String(d.getDate()).padStart(2, '0')
  ].join('-');
};
export function validate(item) {
  const errors = {};
  for (const field of [
    'title',
    'type',
    'category',
    'description',
    'location',
    'date',
    'reporterName',
    'contact',
    'image'
  ])
    if (!String(item[field] || '').trim()) errors[field] = 'هذا الحقل مطلوب.';
  if (item.date && (!Number.isFinite(Date.parse(item.date)) || item.date > today()))
    errors.date = 'اختر تاريخًا صحيحًا لا يتجاوز اليوم.';
  if (item.contact && !/^[^\s@]+@[^\s@]+\.[^\s@]+$|^\+?[0-9 ()-]{7,20}$/.test(item.contact))
    errors.contact = 'أدخل بريدًا إلكترونيًا أو رقم هاتف صحيحًا.';
  return errors;
}
export function readImage(file) {
  return new Promise((resolve, reject) => {
    if (!file || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type))
      return reject(Error('اختر صورة بصيغة JPG أو PNG أو WebP.'));
    if (file.size > 5 * 1024 * 1024) return reject(Error('يجب ألا يتجاوز حجم الصورة ٥ ميجابايت.'));
    const reader = new FileReader();
    reader.onerror = () => reject(Error('تعذرت قراءة الصورة.'));
    reader.onload = () => {
      const image = new Image();
      image.onerror = () => reject(Error('الصورة غير صالحة.'));
      image.onload = () => {
        const canvas = document.createElement('canvas');
        const scale = Math.min(1, 900 / Math.max(image.width, image.height));
        canvas.width = Math.round(image.width * scale);
        canvas.height = Math.round(image.height * scale);
        canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.76));
      };
      image.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
