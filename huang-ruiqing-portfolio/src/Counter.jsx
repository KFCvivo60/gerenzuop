import { motion, useSpring, useTransform } from 'motion/react';
import { useEffect } from 'react';
import './Counter.css';

function Number({ mv, number, height }) {
  const y = useTransform(mv, (latest) => {
    const placeValue = latest % 10;
    let offset = (10 + number - placeValue) % 10;
    let memo = offset * height;
    if (offset > 5) memo -= 10 * height;
    return memo;
  });

  return (
    <motion.span className="counter-number" style={{ y }}>
      {number}
    </motion.span>
  );
}

function normalizeNearInteger(num) {
  const nearest = Math.round(num);
  const tolerance = 1e-9 * Math.max(1, Math.abs(num));
  return Math.abs(num - nearest) < tolerance ? nearest : num;
}

function getValueRoundedToPlace(value, place) {
  return Math.floor(normalizeNearInteger(value / place));
}

function Digit({ place, value, height, digitStyle }) {
  const valueRoundedToPlace = getValueRoundedToPlace(value, place);
  const animatedValue = useSpring(0, { stiffness: 80, damping: 20, mass: 0.8 });

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <span className="counter-digit" style={{ height, ...digitStyle }}>
      {Array.from({ length: 10 }, (_, i) => (
        <Number key={i} mv={animatedValue} number={i} height={height} />
      ))}
    </span>
  );
}

export function SlotText({
  text,
  fontSize = 100,
  padding = 0,
  gap = 1,
  textColor = 'inherit',
  fontWeight = 'inherit',
  containerStyle,
  counterStyle,
  digitStyle,
}) {
  const height = fontSize + padding;
  const y = useSpring(height, { stiffness: 80, damping: 20, mass: 0.8 });
  const opacity = useSpring(0, { stiffness: 80, damping: 20, mass: 0.8 });

  useEffect(() => {
    y.set(0);
    opacity.set(1);
  }, [opacity, y, text]);

  return (
    <span className="counter-container" style={containerStyle}>
      <motion.span
        className="counter-counter"
        style={{
          y,
          opacity,
          fontSize,
          gap,
          color: textColor,
          fontWeight,
          ...counterStyle,
        }}
      >
        <span className="counter-letter" style={{ height, ...digitStyle }}>
          {String(text).toUpperCase()}
        </span>
      </motion.span>
    </span>
  );
}

export default function Counter({
  value,
  fontSize = 100,
  padding = 0,
  places,
  gap = 8,
  borderRadius = 4,
  horizontalPadding = 0,
  textColor = 'inherit',
  fontWeight = 'inherit',
  containerStyle,
  counterStyle,
  digitStyle,
  gradientHeight = 16,
  gradientFrom = 'rgba(8, 10, 12, 0.42)',
  gradientTo = 'transparent',
  topGradientStyle,
  bottomGradientStyle,
}) {
  const height = fontSize + padding;
  const resolvedPlaces =
    places ??
    String(Math.floor(Math.abs(value)))
      .split('')
      .map((_, i, arr) => 10 ** (arr.length - i - 1));

  return (
    <span className="counter-container" style={containerStyle}>
      <span
        className="counter-counter"
        style={{
          fontSize,
          gap,
          borderRadius,
          paddingLeft: horizontalPadding,
          paddingRight: horizontalPadding,
          color: textColor,
          fontWeight,
          ...counterStyle,
        }}
      >
        {resolvedPlaces.map((place) => (
          <Digit key={place} place={place} value={value} height={height} digitStyle={digitStyle} />
        ))}
      </span>
      <span className="gradient-container">
        <span
          className="top-gradient"
          style={topGradientStyle ?? { height: gradientHeight, background: `linear-gradient(to bottom, ${gradientFrom}, ${gradientTo})` }}
        />
        <span
          className="bottom-gradient"
          style={bottomGradientStyle ?? { height: gradientHeight, background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})` }}
        />
      </span>
    </span>
  );
}
