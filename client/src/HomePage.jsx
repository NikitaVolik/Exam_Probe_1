export default function HomePage({user}) {
  return (
    <>
      <section className="grid cols-2 home-hero">
        <img className="hero-image" src="/images/Article_176035_860_575.webp" alt="" />
        <div className="hero-content stack">
          <h1>АвтоЗаказ</h1>
          <p>Выберите интересующий автомобиль и оформите заказ.</p>
          <a className="btn" href={user ? "/new" : "/login?next=/new"}>
            Оформить заказ
          </a>
        </div>
      </section>
      <section className="stack">
        <h2>Популярные автомобили</h2>
        <div className="grid cols-2">
          <img className="grid-image" src="/images/19586img1.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/cx-5-2-fl-tmbold.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/gac-trumpchi-m8-09-1024x597.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/images.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/krx-tmbold-550x300.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/monjaro-tmbold-550x300.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/s07-tmb-old.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/toyota-sedan-front1.webp" alt="" loading="lazy" />
          <img className="grid-image" src="/images/wey80-tmbold-1-550x300.webp" alt="" loading="lazy" />
        </div>
      </section>
    </>
  )
}