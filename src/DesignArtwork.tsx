import { useState } from 'react';
import { Image, StyleSheet, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import Icon from '@expo/vector-icons/Ionicons';

export function ProfilePhoto({size}:{size:number}) {
  return <Image source={require('../public/assets/member.jpg')} accessible={false}
    style={{width:size,height:size,borderRadius:size/2}}/>;
}

// These are the unmodified image fills exported by Figma, not rendered node
// screenshots. Only decorative regions are visible; controls and copy are native.
const fills = {
  splash: require('../public/assets/fb03ce878a8e5370.png') as ImageSourcePropType,
  auth: require('../public/assets/0fd2b357a159a416.png') as ImageSourcePropType,
  details: require('../public/assets/92a8a71e3fc0c10a.png') as ImageSourcePropType,
  settings: require('../public/assets/ca4d936cf68f536c.png') as ImageSourcePropType,
  menu: require('../public/assets/5870615b5dfb42ed.png') as ImageSourcePropType,
  offers: require('../public/assets/29f4b77ce877630d.png') as ImageSourcePropType,
  friends: require('../public/assets/4fca13b4ee8d4428.png') as ImageSourcePropType,
  tickers: require('../public/assets/ffed9eb176461aeb.png') as ImageSourcePropType,
  learn: require('../public/assets/f22576dc608cfec6.png') as ImageSourcePropType,
  market: require('../public/assets/cb50349cd05022d9.png') as ImageSourcePropType,
  monthly: require('../public/assets/7e99e9a2cfb45a4c.png') as ImageSourcePropType,
  money: require('../public/assets/6d5ba578baf5bf9d.png') as ImageSourcePropType,
  card: require('../public/assets/9fd99058a4951d5a.png') as ImageSourcePropType,
  discover: require('../public/assets/831dfd6d9991a3a9.png') as ImageSourcePropType,
  stocks: require('../public/assets/0ce8bcc91a791a30.png') as ImageSourcePropType,
  account: require('../public/assets/3238ff0db78b239e.png') as ImageSourcePropType,
  identity: require('../public/assets/edb78488a2ab5977.png') as ImageSourcePropType,
  verify: require('../public/assets/25cf9e214d1bc181.png') as ImageSourcePropType,
};

type Region = readonly [keyof typeof fills, x: number, y: number, w: number, h: number];
// Coordinates use a 250 × 548 reference grid for each image fill.
export const artwork = {
  wordmark: ['splash', 60, 257, 130, 35],
  help: ['auth', 222, 42, 13, 18],
  close: ['identity', 226, 38, 14, 14],
  back: ['learn', 8, 43, 12, 16],
  alert: ['learn', 223, 42, 18, 18],
  search: ['tickers', 44, 44, 13, 14],
  lock: ['details', 12, 270, 18, 18],
  atm: ['details', 12, 322, 18, 18],
  pin: ['details', 12, 375, 18, 18],
  cardSupport: ['details', 12, 428, 18, 18],
  article: ['settings', 23, 183, 16, 17],
  star: ['menu', 13, 84, 18, 18],
  family: ['menu', 13, 131, 18, 18],
  limits: ['menu', 13, 178, 18, 18],
  notices: ['menu', 13, 224, 18, 18],
  documents: ['menu', 13, 271, 18, 18],
  support: ['menu', 13, 318, 18, 18],
  contacts: ['discover', 0, 101, 250, 76],
  referral: ['friends', 13, 195, 227, 192],
  cash: ['offers', 13, 153, 109, 109],
  eagle: ['offers', 131, 153, 109, 109],
  thred: ['offers', 13, 312, 109, 109],
  wish: ['offers', 131, 312, 109, 109],
  discount: ['offers', 12, 286, 10, 11],
  book: ['learn', 54, 119, 136, 104],
  TSLA: ['tickers', 48, 218, 29, 29],
  NVDA: ['tickers', 152, 218, 29, 29],
  etf: ['tickers', 48, 413, 29, 29],
  META: ['monthly', 30, 187, 29, 29],
  JNJ: ['monthly', 30, 234, 29, 29],
  'BRK.A': ['monthly', 30, 283, 29, 29],
  marketWatch: ['market', 30, 92, 29, 29],
  finance: ['market', 42, 222, 40, 40],
  business: ['market', 146, 222, 40, 40],
  savings: ['money', 22, 255, 41, 41],
  bitcoin: ['money', 136, 265, 100, 70],
  invest: ['money', 17, 393, 100, 70],
  tax: ['money', 136, 406, 100, 57],
  chevron: ['money', 105, 237, 7, 10],
  routing: ['money', 221, 96, 8, 10],
  bankOn: ['money', 22, 499, 18, 18],
  bankOff: ['discover', 22, 499, 18, 18],
  cardOff: ['money', 70, 499, 18, 18],
  cardOn: ['card', 70, 499, 18, 18],
  pay: ['money', 118, 499, 18, 18],
  discoverOff: ['money', 164, 499, 18, 18],
  discoverOn: ['discover', 164, 499, 18, 18],
  activity: ['money', 212, 499, 18, 18],
  visa: ['card', 182, 185, 48, 19],
  cardEye: ['card', 209, 87, 18, 19],
  preparing: ['card', 24, 244, 19, 22],
  offerLogos: ['card', 30, 318, 67, 28],
  applePay: ['card', 12, 397, 18, 20],
  roundUps: ['card', 12, 450, 18, 19],
  mcdonalds: ['discover', 20, 241, 38, 38],
  dollarGeneral: ['discover', 20, 295, 38, 38],
  uber: ['discover', 20, 350, 38, 38],
  instacart: ['discover', 20, 404, 38, 38],
  nike: ['stocks', 0, 275, 40, 101],
  ge: ['stocks', 49, 285, 67, 102],
  coke: ['stocks', 123, 277, 68, 102],
  walmart: ['stocks', 198, 285, 52, 102],
  qr: ['account', 27, 92, 17, 21],
  share: ['account', 203, 94, 17, 21],
  invite: ['account', 24, 280, 33, 34],
  personal: ['account', 13, 394, 17, 19],
  banks: ['account', 13, 440, 18, 21],
  security: ['account', 13, 489, 18, 18],
  idShield: ['identity', 15, 72, 36, 41],
  verifyShield: ['verify', 105, 192, 40, 40],
} as const satisfies Record<string, Region>;

export function DesignArtwork({region, width, style, fallback='image-outline'}: {
  region: Region;
  width: number | '100%';
  style?: StyleProp<ViewStyle>;
  fallback?: React.ComponentProps<typeof Icon>['name'];
}) {
  const [failed, setFailed] = useState(false);
  const [source, x, y, w, h] = region;
  return (
    <View pointerEvents="none" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.window, {width, aspectRatio:w/h}, style]}>
      {failed ? <Icon name={fallback} size={16} /> : (
        <Image
          accessible={false}
          source={fills[source]}
          resizeMode="stretch"
          onError={() => setFailed(true)}
          style={{position:'absolute', width:`${250/w*100}%`, height:`${548/h*100}%`, left:`${-x/w*100}%`, top:`${-y/h*100}%`}}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  window: {overflow:'hidden', alignItems:'center', justifyContent:'center'},
});
