import { useRef, useState } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { artwork, DesignArtwork } from './DesignArtwork';
import { C, Tap, tx, ui } from './ui';

export function CashCard({tag,locked}:{tag:string;locked:boolean}) {
  const [reversed,setReversed]=useState(false);
  const progress=useRef(new Animated.Value(0)).current;
  function flip(){
    setReversed(!reversed);
    Animated.timing(progress,{
      toValue:reversed?0:1,duration:420,useNativeDriver:Platform.OS!=='web',
    }).start();
  }
  function face(back:boolean){
    return {
      opacity:progress.interpolate({inputRange:[0,.499,.501,1],outputRange:back?[0,0,1,1]:[1,1,0,0]}),
      transform:[{perspective:1000},{rotateY:progress.interpolate({
        inputRange:[0,1],outputRange:back?['-180deg','0deg']:['0deg','180deg'],
      })}],
    };
  }
  return <Tap label={reversed?`Demo card ending 0000, ${locked?'locked':'preparing'}. Show front`:'Flip Cash Card to see details'} onPress={flip} style={styles.wrapper}>
    <Animated.View pointerEvents="none" style={[styles.card,face(false)]}>
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg accessible={false} width="100%" height="100%" viewBox="0 0 360 226">
        <Defs>
          <LinearGradient id="graphite" x1="0%" y1="0%" x2="85%" y2="100%">
            <Stop offset="0" stopColor="#404248"/>
            <Stop offset=".38" stopColor="#292a30"/>
            <Stop offset=".64" stopColor="#383a42"/>
            <Stop offset=".92" stopColor="#202127"/>
          </LinearGradient>
          <LinearGradient id="metal" x1="0%" y1="0%" x2="100%" y2="80%">
            <Stop offset="0" stopColor="#989da4"/>
            <Stop offset=".45" stopColor="#fcfcfd"/>
            <Stop offset="1" stopColor="#abb1ba"/>
          </LinearGradient>
        </Defs>
        <Rect width={360} height={226} fill="url(#graphite)"/>
        {Array.from({length:30},(_,i)=><Path key={i}
          d={`M${80+i*4} -2 C${250+i*5} 30 ${125+i*3} 154 365 ${153-i*4}`}
          fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={1.4}/>)}
        <Rect x={24} y={93} width={46} height={35} rx={7} fill="url(#metal)" stroke="#a7acb2"/>
        <Path d="M24 105h14v12H24m46-12H56v12h14M38 105l4-5h10l4 5m-18 12 4 5h10l4-5M47 93v7m0 22v6" fill="none" stroke="#969da5"/>
        <Path d="M80 106q3 5 0 9m4-12q5 8 0 15m4-18q7 11 0 21m4-24q9 14 0 27" fill="none" stroke="#b5bbc4" strokeWidth={2} strokeLinecap="round"/>
      </Svg>
    </View>
    <View style={ui.split}>
      <Text numberOfLines={1} style={[tx.h3,ui.fill]}>${tag}</Text>
      <View style={styles.eye}>
        <DesignArtwork region={artwork.cardEye} width={29} style={{borderRadius:16}} fallback="eye-outline"/>
      </View>
    </View>
    <View style={ui.split}>
      <Text style={styles.digits}>{locked?'Locked':'•••• 0000'}</Text>
      <DesignArtwork region={artwork.visa} width={70}/>
    </View>
    </Animated.View>
    <Animated.View pointerEvents="none" style={[styles.card,styles.back,face(true)]}>
      <View style={styles.stripe}/>
      <View style={ui.split}>
        <Text style={styles.digits} numberOfLines={1} adjustsFontSizeToFit>••••  ••••  ••••  0000</Text>
        <Text style={tx.small}>Demo</Text>
      </View>
      <View style={ui.split}>
        <View style={ui.fill}>
          <Text style={tx.h3} numberOfLines={1}>${tag}</Text>
          <Text style={tx.small}>{locked?'Locked':'Preparing card'}</Text>
        </View>
        <Text style={tx.small}>Tap to flip</Text>
      </View>
    </Animated.View>
  </Tap>;
}

const styles=StyleSheet.create({
  wrapper:{width:'100%',maxWidth:450,aspectRatio:360/226,alignSelf:'center',marginVertical:8,borderRadius:24},
  card:{...ui.card,...StyleSheet.absoluteFill,backfaceVisibility:'hidden',
    justifyContent:'space-between',padding:21,borderRadius:24,
    borderWidth:1,borderColor:'#505157',boxShadow:'0px 8px 18px rgba(26,36,46,0.12), 0px 2px 4px rgba(26,36,46,0.08)'},
  back:{backgroundColor:'#32333a',padding:16},
  stripe:{height:'23%',marginHorizontal:-16,backgroundColor:'#101013'},
  eye:{...ui.center,width:44,height:44,margin:-8,borderRadius:22},
  digits:{...tx.h3,letterSpacing:1.6,color:'#ecedf0'},
});
