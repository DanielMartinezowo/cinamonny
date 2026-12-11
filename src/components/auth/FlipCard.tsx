import { useEffect, useState, type ReactNode } from 'react';
import { Animated, Easing, StyleSheet, View } from 'react-native';

type FlipCardProps = {
  /** Cara visible: `false` = front, `true` = back. */
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  duration?: number;
};

/**
 * Giro 3D de una tarjeta con dos caras.
 * Única responsabilidad: la animación. Las caras se pasan ya montadas.
 */
export function FlipCard({ flipped, front, back, duration = 420 }: FlipCardProps) {
  // useState (y no useRef) para que el compilador de React no lo trate como ref.
  const [progress] = useState(() => new Animated.Value(flipped ? 180 : 0));
  const [frontHeight, setFrontHeight] = useState(0);
  const [backHeight, setBackHeight] = useState(0);

  useEffect(() => {
    Animated.timing(progress, {
      toValue: flipped ? 180 : 0,
      duration,
      easing: Easing.inOut(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [duration, flipped, progress]);

  const frontRotation = progress.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });
  const backRotation = progress.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <View style={{ height: Math.max(frontHeight, backHeight) }}>
      <Animated.View
        onLayout={(event) => setFrontHeight(event.nativeEvent.layout.height)}
        pointerEvents={flipped ? 'none' : 'auto'}
        accessibilityElementsHidden={flipped}
        importantForAccessibility={flipped ? 'no-hide-descendants' : 'auto'}
        style={[
          styles.face,
          { transform: [{ perspective: 1000 }, { rotateY: frontRotation }] },
        ]}
      >
        {front}
      </Animated.View>

      <Animated.View
        onLayout={(event) => setBackHeight(event.nativeEvent.layout.height)}
        pointerEvents={flipped ? 'auto' : 'none'}
        accessibilityElementsHidden={!flipped}
        importantForAccessibility={flipped ? 'auto' : 'no-hide-descendants'}
        style={[
          styles.face,
          { transform: [{ perspective: 1000 }, { rotateY: backRotation }] },
        ]}
      >
        {back}
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  face: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    backfaceVisibility: 'hidden',
  },
});
