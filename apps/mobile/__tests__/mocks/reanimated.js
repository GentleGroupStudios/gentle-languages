/**
 * Minimal Reanimated stand-in covering the API surface the app uses (animations resolve instantly).
 * Mapped over `react-native-reanimated/mock` in jest config so expo-router's testing-library mocks use it too.
 */
module.exports = (() => {
  const RN = require('react-native');
  const passthrough = (C) => C;
  const anim = (to) => to;
  const layout = { duration: () => layout, delay: () => layout, springify: () => layout, damping: () => layout, stiffness: () => layout, reduceMotion: () => layout };
  const Animated = {
    View: RN.View, Text: RN.Text, ScrollView: RN.ScrollView, FlatList: RN.FlatList, Image: RN.Image,
    createAnimatedComponent: passthrough,
  };
  return {
    __esModule: true,
    default: Animated,
    ...Animated,
    useSharedValue: (v) => {
      const sv = { value: v, get: () => sv.value, set: (n) => { sv.value = typeof n === 'function' ? n(sv.value) : n; } };
      return sv;
    },
    useAnimatedStyle: (fn) => fn(),
    useAnimatedProps: (fn) => fn(),
    withTiming: anim, withSpring: anim, withDelay: (_d, a) => a, withRepeat: (a) => a, withSequence: (...a) => a[a.length - 1],
    cancelAnimation: () => {},
    Easing: new Proxy({}, { get: () => () => () => 0 }),
    FadeInUp: layout, FadeOutDown: layout, FadeInDown: layout, FadeIn: layout, FadeOut: layout, SlideInDown: layout, ZoomIn: layout, LinearTransition: layout,
    ReduceMotion: { System: 'system', Always: 'always', Never: 'never' },
  };
})();
