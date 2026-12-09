import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, MapPin, CalendarDays, Mail, User, UserCheck, Sparkles } from 'lucide-react';
import { ItemImage, StatusBadge, ItemGrid } from '../components/ItemCard';
import { Modal } from '../components/UI';
import { localUser, innerPlace } from '../utils/items';
import { matchItems } from '../utils/itemMatching';
export default function Details({ items }) {
  const { id } = useParams();
  const item = items.find(i => i.id === id);
  const [contact, setContact] = useState(false);
  if (!item)
    return (
      <section className="wrap section">
        <h1>لم يتم العثور على الغرض</h1>
        <Link to="/browse">العودة إلى التصفح</Link>
      </section>
    );
  const matches = matchItems(item, items);
  return (
    <section className="wrap section">
      <Link to="/browse" className="text-link">
        <ArrowLeft size={17} /> العودة إلى التصفح
      </Link>
      <div className="detail-grid">
        <div className="detail-image">
          <ItemImage item={item} />
          <StatusBadge item={item} />
        </div>
        <div className="detail-info">
          <span className="eyebrow">{item.category}</span>
          <h1>{item.title}</h1>
          <p className="muted">{item.description}</p>
          <div className="detail-facts">
            <p>
              <MapPin />{' '}
              <span>
                الموقع الجامعي<strong>{item.location}</strong>
                {innerPlace(item) && <em className="place-detail">{innerPlace(item)}</em>}
              </span>
            </p>
            <p>
              <CalendarDays />{' '}
              <span>
                {item.type === 'Lost' ? 'تاريخ الفقد' : 'تاريخ العثور'}
                <strong>{item.date}</strong>
              </span>
            </p>
            <p>
              <User />{' '}
              <span>
                المبلّغ<strong>{item.reporterName}</strong>
              </span>
            </p>
          </div>
          {item.userId === localUser && item.returnedTo && (
            <div className="returned-box">
              <strong>
                <UserCheck size={18} /> تم تسليم الغرض
              </strong>
              <span>
                المستلم: <b>{item.returnedTo.name}</b>
              </span>
              <span>
                الجوال:{' '}
                <a href={'tel:' + item.returnedTo.phone} dir="ltr">
                  {item.returnedTo.phone}
                </a>
              </span>
              <span>تاريخ الاستلام: {item.returnedTo.date}</span>
              <small>تظهر هذه البيانات لصاحب البلاغ فقط.</small>
            </div>
          )}
          <div className="actions">
            <button className="button primary" onClick={() => setContact(true)}>
              <Mail size={18} /> التواصل مع المبلّغ
            </button>
            {item.userId === localUser && (
              <Link className="button outline" to={'/edit/' + id}>
                تعديل البلاغ
              </Link>
            )}
          </div>
        </div>
      </div>
      <div className="section">
        <h2>
          <Sparkles size={23} /> المطابقات المحتملة
        </h2>
        <p className="muted">
          اقتراحات حسب التصنيف والموقع والكلمات والتاريخ. تحقق من الملكية قبل الاستلام.
        </p>
        {matches.length ? (
          <>
            <div className="match-labels">
              {matches.map(i => (
                <span key={i.id}>
                  {i.title}: {i.score}/100 نقطة
                </span>
              ))}
            </div>
            <ItemGrid items={matches} />
          </>
        ) : (
          <p>لا توجد مطابقات محتملة حاليًا.</p>
        )}
      </div>
      <div className="section">
        <h2>بلاغات مشابهة</h2>
        <ItemGrid
          items={items
            .filter(
              i => i.id !== id && i.category === item.category && !matches.some(m => m.id === i.id)
            )
            .slice(0, 4)}
        />
      </div>
      {contact && (
        <Modal title="التواصل مع المبلّغ" onClose={() => setContact(false)}>
          <p>
            {item.status === 'Returned'
              ? `تمت استعادة هذا الغرض وتسليمه لصاحبه. إذا كان لديك استفسار عنه، يمكنك التواصل مع ${item.reporterName}.`
              : item.type === 'Lost'
                ? `هل وجدت هذا الغرض؟ تواصل مع ${item.reporterName} لترتيب تسليمه في مكان آمن داخل الجامعة.`
                : `هل هذا الغرض لك؟ تواصل مع ${item.reporterName} للتحقق من ملكيتك وترتيب استلامه في مكان آمن داخل الجامعة.`}
          </p>
          <p className="contact-value">{item.contact}</p>
          <a
            className="button primary"
            href={
              item.contact.includes('@')
                ? 'mailto:' +
                  item.contact +
                  '?subject=' +
                  encodeURIComponent('FindMyCampus: ' + item.title)
                : 'tel:' + item.contact.replace(/[^+0-9]/g, '')
            }
          >
            {item.contact.includes('@') ? 'فتح تطبيق البريد' : 'الاتصال بالمبلّغ'}
          </a>
        </Modal>
      )}
    </section>
  );
}
