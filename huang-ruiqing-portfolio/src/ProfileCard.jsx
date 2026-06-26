import React, { useCallback, useEffect, useMemo, useRef } from 'react';
import './ProfileCard.css';

const clamp = (value, min = 0, max = 100) => Math.min(Math.max(value, min), max);
const round = (value, precision = 3) => Number.parseFloat(value.toFixed(precision));
const adjust = (value, fromMin, fromMax, toMin, toMax) =>
  round(toMin + ((toMax - toMin) * (value - fromMin)) / (fromMax - fromMin));

function ProfileCard({
  avatarUrl,
  miniAvatarUrl,
  name = '黄睿擎',
  title = '视觉设计师',
  handle = 'HRQ',
  status = 'Available',
  contactText = '联系我',
  innerGradient = 'linear-gradient(145deg, rgba(215,226,234,.18) 0%, rgba(132,216,197,.12) 100%)',
  behindGlowEnabled = true,
  behindGlowColor = 'rgba(132, 216, 197, 0.44)',
  behindGlowSize = '48%',
  enableTilt = true,
  showDetails = false,
  showUserInfo = false,
  className = '',
  onContactClick,
}) {
  const wrapRef = useRef(null);
  const shellRef = useRef(null);
  const rafRef = useRef(null);

  const setVarsFromEvent = useCallback((event) => {
    const shell = shellRef.current;
    const wrap = wrapRef.current;
    if (!shell || !wrap) return;

    const rect = shell.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const percentX = clamp((x / rect.width) * 100);
    const percentY = clamp((y / rect.height) * 100);
    const centerX = percentX - 50;
    const centerY = percentY - 50;

    wrap.style.setProperty('--pointer-x', `${percentX}%`);
    wrap.style.setProperty('--pointer-y', `${percentY}%`);
    wrap.style.setProperty('--background-x', `${adjust(percentX, 0, 100, 35, 65)}%`);
    wrap.style.setProperty('--background-y', `${adjust(percentY, 0, 100, 35, 65)}%`);
    wrap.style.setProperty('--pointer-from-center', `${clamp(Math.hypot(percentY - 50, percentX - 50) / 50, 0, 1)}`);
    wrap.style.setProperty('--rotate-x', `${round(-(centerX / 5))}deg`);
    wrap.style.setProperty('--rotate-y', `${round(centerY / 4)}deg`);
  }, []);

  const handlePointerMove = useCallback(
    (event) => {
      if (!enableTilt) return;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => setVarsFromEvent(event));
    },
    [enableTilt, setVarsFromEvent],
  );

  const handlePointerEnter = useCallback(
    (event) => {
      shellRef.current?.classList.add('active');
      setVarsFromEvent(event);
    },
    [setVarsFromEvent],
  );

  const handlePointerLeave = useCallback(() => {
    const wrap = wrapRef.current;
    shellRef.current?.classList.remove('active');
    if (!wrap) return;
    wrap.style.setProperty('--pointer-x', '50%');
    wrap.style.setProperty('--pointer-y', '50%');
    wrap.style.setProperty('--background-x', '50%');
    wrap.style.setProperty('--background-y', '50%');
    wrap.style.setProperty('--pointer-from-center', '0');
    wrap.style.setProperty('--rotate-x', '0deg');
    wrap.style.setProperty('--rotate-y', '0deg');
  }, []);

  useEffect(
    () => () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    },
    [],
  );

  const cardStyle = useMemo(
    () => ({
      '--inner-gradient': innerGradient,
      '--behind-glow-color': behindGlowColor,
      '--behind-glow-size': behindGlowSize,
    }),
    [innerGradient, behindGlowColor, behindGlowSize],
  );

  return (
    <div ref={wrapRef} className={`pc-card-wrapper ${className}`.trim()} style={cardStyle}>
      {behindGlowEnabled && <div className="pc-behind" />}
      <div
        ref={shellRef}
        className="pc-card-shell"
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <section className="pc-card">
          <div className="pc-inside">
            <div className="pc-shine" />
            <div className="pc-glare" />
            <div className="pc-content pc-avatar-content">
              <img className="avatar" src={avatarUrl} alt={`${name} 作品视觉`} loading="lazy" decoding="async" />
              {showUserInfo && (
                <div className="pc-user-info">
                  <div className="pc-user-details">
                    <div className="pc-mini-avatar">
                      <img src={miniAvatarUrl || avatarUrl} alt={`${name} mini avatar`} loading="lazy" decoding="async" />
                    </div>
                    <div className="pc-user-text">
                      <div className="pc-handle">@{handle}</div>
                      <div className="pc-status">{status}</div>
                    </div>
                  </div>
                  <button className="pc-contact-btn" onClick={onContactClick} type="button">
                    {contactText}
                  </button>
                </div>
              )}
            </div>
            {showDetails && (
              <div className="pc-content">
                <div className="pc-details">
                  <h3>{name}</h3>
                  <p>{title}</p>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default React.memo(ProfileCard);
