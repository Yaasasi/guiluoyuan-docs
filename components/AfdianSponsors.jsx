import sponsors from '../data/sponsors.json'

export function AfdianSponsors() {
  if (!Array.isArray(sponsors) || sponsors.length === 0) {
    return null
  }

  return (
    <div style={{ marginTop: '1.5rem' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))',
          gap: '0.875rem'
        }}
      >
        {sponsors.map(sponsor => {
          const displayName = sponsor.name || sponsor.id
          return (
            <div
              key={sponsor.id || displayName}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 0.9rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(128, 128, 128, 0.22)',
                background: 'rgba(128, 128, 128, 0.05)'
              }}
            >
              {sponsor.avatar ? (
                <img
                  src={sponsor.avatar}
                  alt={displayName}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '9999px',
                    objectFit: 'cover',
                    flexShrink: 0
                  }}
                />
              ) : (
                <div
                  aria-hidden="true"
                  style={{
                    width: '40px',
                    height: '40px',
                    borderRadius: '9999px',
                    display: 'grid',
                    placeItems: 'center',
                    fontWeight: 700,
                    background: 'rgba(128, 128, 128, 0.18)',
                    flexShrink: 0
                  }}
                >
                  {displayName.slice(0, 1).toUpperCase()}
                </div>
              )}
              <span
                title={displayName}
                style={{
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {displayName}
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
