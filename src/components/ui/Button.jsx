import Icon from './Icon.jsx'

const SIZES = {
  sm: { padding: '6px 12px', fontSize: 13 },
  md: { padding: '10px 16px', fontSize: 14 },
  lg: { padding: '14px 22px', fontSize: 15 },
}

const VARIANTS = {
  primary: { background: '#0F172A', color: '#fff', border: '1px solid #0F172A' },
  secondary: { background: '#fff', color: '#0F172A', border: '1px solid #E2E8F0' },
  ghost: { background: 'transparent', color: '#0F172A', border: '1px solid transparent' },
  accent: {
    background: 'linear-gradient(135deg, #7C3AED 0%, #06B6D4 100%)',
    color: '#fff',
    border: '1px solid transparent',
  },
  danger: { background: '#fff', color: '#DC2626', border: '1px solid #FECACA' },
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  onClick,
  disabled,
  full,
  type = 'button',
  style,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        fontFamily: 'inherit',
        fontWeight: 500,
        cursor: disabled ? 'not-allowed' : 'pointer',
        borderRadius: 10,
        transition: 'all .15s ease',
        width: full ? '100%' : 'auto',
        opacity: disabled ? 0.55 : 1,
        whiteSpace: 'nowrap',
        ...SIZES[size],
        ...VARIANTS[variant],
        ...style,
      }}
    >
      {icon && <Icon name={icon} size={16} />}
      {children}
      {iconRight && <Icon name={iconRight} size={16} />}
    </button>
  )
}
