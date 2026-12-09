import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Pencil, Trash2, CheckCircle2 } from 'lucide-react';
import { statistics, localUser, placeLabel } from '../utils/items';
import { Stats, Modal } from '../components/UI';
import { ItemImage, StatusBadge, EmptyState } from '../components/ItemCard';
export default function MyReports({ items, save, notify }) {
  const own = items.filter(i => i.userId === localUser);
  const [pending, setPending] = useState(null);
  function confirm() {
    const next =
      pending.action === 'delete'
        ? items.filter(i => i.id !== pending.item.id)
        : items.map(i => (i.id === pending.item.id ? { ...i, status: 'Returned' } : i));
    if (save(next)) {
      notify(pending.action === 'delete' ? 'تم حذف البلاغ.' : 'تم تحديث الحالة إلى مسترد.');
      setPending(null);
    }
  }
  return (
    <section className="wrap section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">نشاطك</span>
          <h1>بلاغاتي</h1>
          <p className="muted">أدر بلاغاتك على هذا الجهاز.</p>
        </div>
        <Link to="/report" className="button primary">
          <Plus size={18} /> بلاغ جديد
        </Link>
      </div>
      <Stats stats={statistics(own)} />
      <h2 className="dashboard-title">سجل البلاغات</h2>
      {own.length ? (
        <div className="report-list">
          {own.map(i => (
            <article key={i.id}>
              <div className="report-thumb">
                <ItemImage item={i} />
              </div>
              <div className="report-title">
                <Link to={'/item/' + i.id}>
                  <h3>{i.title}</h3>
                </Link>
                <p>
                  {placeLabel(i)} · {i.date}
                </p>
                <StatusBadge item={i} />
              </div>
              <div className="actions">
                <Link className="button outline small" to={'/edit/' + i.id}>
                  <Pencil size={15} /> تعديل
                </Link>
                {i.status !== 'Returned' && (
                  <button
                    className="button outline small"
                    onClick={() => setPending({ item: i, action: 'return' })}
                  >
                    <CheckCircle2 size={15} /> تمت الاستعادة
                  </button>
                )}
                <button
                  className="button danger small"
                  onClick={() => setPending({ item: i, action: 'delete' })}
                >
                  <Trash2 size={15} /> حذف
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <EmptyState message="لا توجد لديك بلاغات حتى الآن." />
      )}
      {pending && (
        <Modal
          title={pending.action === 'delete' ? 'حذف البلاغ؟' : 'تأكيد استعادة الغرض'}
          onClose={() => setPending(null)}
        >
          <p>
            {pending.action === 'delete' ? 'حذف نهائي' : 'تأكيد الاستعادة'}:{' '}
            <strong>{pending.item.title}</strong>?
          </p>
          <div className="actions">
            <button
              className={'button ' + (pending.action === 'delete' ? 'danger' : 'primary')}
              onClick={confirm}
            >
              تأكيد
            </button>
            <button className="button outline" onClick={() => setPending(null)}>
              إلغاء
            </button>
          </div>
        </Modal>
      )}
    </section>
  );
}
