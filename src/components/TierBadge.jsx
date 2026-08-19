export default function TierBadge({ tier, size }) {
  if (!tier) return null
  return (
    <span className={`tier-badge tier-${tier.key}${size === 'sm' ? ' tier-sm' : ''}`}>
      <span className="tier-name">{tier.name}</span>
      {tier.number > 0 && <span className="tier-num">T{tier.number}</span>}
    </span>
  )
}
