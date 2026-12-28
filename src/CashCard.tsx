import { StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { artwork, DesignArtwork } from './DesignArtwork';
import { C, Tap, tx, ui } from './ui';

export function CashCard({tag,locked,onDetails}:{tag:string;locked:boolean;onDetails:()=>void}) {
  return <View style={styles.card}>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg accessible={false} width="100%" height="100%" viewBox="0 0 360 226">
        <Defs>
          <LinearGradient id="pearl" x1="0%" y1="0%" x2="85%" y2="100%">
            <Stop offset="0" stopColor="#fff"/>
            <Stop offset=".38" stopColor="#f5f6fa"/>
            <Stop offset=".64" stopColor="#e5ebee"/>
            <Stop offset=".92" stopColor="#fff"/>
          </LinearGradient>
          <LinearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="80%">
            <Stop offset="0" stopColor="#989da4"/>
            <Stop offset=".45" stopColor="#fcfcfd"/>
            <Stop offset="1" stopColor="#abb1ba"/>
          </LinearGradient>
        </Defs>
        <Rect width={360} height={226} fill="url(#pearl)"/>
        {Array.from({length:30},(_,i)=><Path key={i}
          d={`M${80+i*4} -2 C${250+i*5} 30 ${125+i*3} 154 365 ${153-i*4}`}
          fill="none" stroke="#fff" strokeOpacity={0.84} strokeWidth={1.4}/>)}
        <Rect x={24} y={93} width={46} height={35} rx={7} fill="url(#metal)" stroke="#a7acb2"/>
        <Path d="M24 105h14v12H24m46-12H56v12h14M38 105l4-5h10l4 5m-18 12 4 5h10l4-5M47 93v7m0 22v6" fill="none" stroke="#969da5"/>
        <Path d="M80 106q3 5 0 9m4-12q5 8 0 15m4-18q7 11 0 21m4-24q9 14 0 27" fill="none" stroke="#697179" strokeWidth={2} strokeLinecap="round"/>
      </Svg>
    </View>
    <View style={ui.split}>
      <Text numberOfLines={1} style={[tx.h3,ui.fill]}>${tag}</Text>
      <Tap label="Card details" style={styles.eye} onPress={onDetails}>
        <DesignArtwork region={artwork.cardEye} width={29} style={{borderRadius:16}} fallback="eye-outline"/>
      </Tap>
    </View>
    <View style={ui.split}>
      <Text style={styles.digits}>{locked?'Locked':'•••• 0000'}</Text>
      <DesignArtwork region={artwork.visa} width={70}/>
    </View>
  </View>;
}

const styles=StyleSheet.create({
  card:{...ui.card,width:'100%',maxWidth:450,aspectRatio:360/226,alignSelf:'center',
    justifyContent:'space-between',padding:21,marginVertical:8,borderRadius:24,
    borderWidth:1,borderColor:C.white,boxShadow:'0px 8px 18px rgba(26,36,46,0.12), 0px 2px 4px rgba(26,36,46,0.08)'},
  eye:{...ui.center,width:44,height:44,margin:-8,borderRadius:22},
  digits:{...tx.h3,letterSpacing:1.6,color:'#495058'},
});
