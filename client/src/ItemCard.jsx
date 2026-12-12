const imageNames = new Map([
  ["Седан", "9120oors9glohlbfwd3gcryy78j6fcvn.webp"],
  ["Хэтчбек", "36ce055df3550b8f0681fddd76db9eefe42c8d4d.webp"],
  ["Кроссовер", "230723_00716.webp"],
  ["Минивэн", "wey80-tmbold-1-550x300.webp"]
])

export default function ItemCard({item, children}) {
  const image = imageNames.get(item.car_body)

  return (
    <article className="card item-card">
      {image && <img className="card-cover" src={"/images/" + image} alt="" loading="lazy" />}
      <div className="card-body">
        {children}
      </div>
    </article>
  )
}