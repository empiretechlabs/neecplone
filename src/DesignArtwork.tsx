import { useState } from 'react';
import { Image, StyleSheet, View, type ImageSourcePropType, type StyleProp, type ViewStyle } from 'react-native';
import Icon from '@expo/vector-icons/Ionicons';

export function ProfilePhoto({size}:{size:number}) {
  return <Image source={require('../public/assets/member.jpg')} accessible={false}
    style={{width:size,height:size,borderRadius:size/2}}/>;
}

// Dark artwork atlas in logical units (4 pixels per unit), with transparent icon edges.
const atlas = require('./dark-art.png') as ImageSourcePropType;
const atlasWidth=500, atlasHeight=602;
type Region = readonly [x:number, y:number, w:number, h:number];
export const artwork = {
  'wordmark': [214, 491, 130, 35],
  'help': [431, 535, 13, 18],
  'close': [451, 568, 14, 14],
  'back': [418, 568, 12, 16],
  'alert': [178, 568, 18, 18],
  'search': [434, 568, 13, 14],
  'lock': [448, 535, 18, 18],
  'atm': [470, 535, 18, 18],
  'pin': [2, 568, 18, 18],
  'cardSupport': [24, 568, 18, 18],
  'article': [398, 568, 16, 17],
  'star': [46, 568, 18, 18],
  'family': [68, 568, 18, 18],
  'limits': [90, 568, 18, 18],
  'notices': [112, 568, 18, 18],
  'documents': [134, 568, 18, 18],
  'support': [156, 568, 18, 18],
  'contacts': [174, 311, 250, 76],
  'referral': [2, 2, 227, 192],
  'cash': [233, 2, 109, 109],
  'eagle': [346, 2, 109, 109],
  'thred': [2, 198, 109, 109],
  'wish': [115, 198, 109, 109],
  'discount': [469, 568, 10, 11],
  'book': [228, 198, 136, 104],
  'TSLA': [385, 491, 29, 29],
  'NVDA': [418, 491, 29, 29],
  'etf': [451, 491, 29, 29],
  'META': [35, 535, 29, 29],
  'JNJ': [68, 535, 29, 29],
  'BRK.A': [101, 535, 29, 29],
  'marketWatch': [2, 535, 29, 29],
  'finance': [399, 417, 40, 40],
  'business': [443, 417, 40, 40],
  'savings': [314, 417, 41, 41],
  'bitcoin': [2, 417, 100, 70],
  'invest': [106, 417, 100, 70],
  'tax': [210, 417, 100, 57],
  'chevron': [483, 568, 7, 10],
  'routing': [2, 590, 8, 10],
  'bankOn': [200, 568, 18, 18],
  'bankOff': [332, 568, 18, 18],
  'cardOff': [222, 568, 18, 18],
  'cardOn': [310, 568, 18, 18],
  'pay': [244, 568, 18, 18],
  'discoverOff': [266, 568, 18, 18],
  'discoverOn': [354, 568, 18, 18],
  'activity': [288, 568, 18, 18],
  'visa': [314, 535, 48, 19],
  'cardEye': [366, 535, 18, 19],
  'preparing': [205, 535, 19, 22],
  'offerLogos': [134, 535, 67, 28],
  'applePay': [292, 535, 18, 20],
  'roundUps': [388, 535, 18, 19],
  'mcdonalds': [46, 491, 38, 38],
  'dollarGeneral': [88, 491, 38, 38],
  'uber': [130, 491, 38, 38],
  'instacart': [172, 491, 38, 38],
  'nike': [130, 311, 40, 101],
  'ge': [368, 198, 67, 102],
  'coke': [2, 311, 68, 102],
  'walmart': [74, 311, 52, 102],
  'qr': [228, 535, 17, 21],
  'share': [249, 535, 17, 21],
  'invite': [348, 491, 33, 34],
  'personal': [410, 535, 17, 19],
  'banks': [270, 535, 18, 21],
  'security': [376, 568, 18, 18],
  'idShield': [359, 417, 36, 41],
  'verifyShield': [2, 491, 40, 40],
} as const satisfies Record<string, Region>;

export function DesignArtwork({region, width, style, fallback='image-outline'}: {
  region: Region;
  width: number | '100%';
  style?: StyleProp<ViewStyle>;
  fallback?: React.ComponentProps<typeof Icon>['name'];
}) {
  const [failed, setFailed] = useState(false);
  const [x, y, w, h] = region;
  return (
    <View pointerEvents="none" accessible={false} accessibilityElementsHidden importantForAccessibility="no-hide-descendants" style={[styles.window, {width, aspectRatio:w/h}, style]}>
      {failed ? <Icon name={fallback} size={16} /> : (
        <Image
          accessible={false}
          source={atlas}
          resizeMode="stretch"
          onError={() => setFailed(true)}
          style={{position:'absolute', width:`${atlasWidth/w*100}%`, height:`${atlasHeight/h*100}%`, left:`${-x/w*100}%`, top:`${-y/h*100}%`}}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  window: {overflow:'hidden', alignItems:'center', justifyContent:'center'},
});
