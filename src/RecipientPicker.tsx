import { useEffect, useRef, useState } from 'react';
import { Animated, Keyboard, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { Body, C, Icon, Tap, ui } from './ui';

const contacts=[
  ['Maya Chen','demoMaya','#a03986'],['Jordan Lee','demoJordan','#2461b8'],
  ['Avery Brooks','demoAvery','#027664'],['Eli Parker','demoEli','#974828'],
  ['Sam Rivera','demoSam','#684bad'],['Noah Taylor','demoNoah','#a3314b'],
];

const native=Platform.OS!=='web';

function SelectionMark(){
  const scale=useRef(new Animated.Value(.4)).current;
  useEffect(()=>{
    const pop=Animated.spring(scale,{toValue:1,speed:28,bounciness:9,useNativeDriver:native});
    pop.start();
    return ()=>pop.stop();
  },[scale]);
  return <Animated.View style={[ui.center,s.check,s.checked,{transform:[{scale}]}]}>
    <Icon name="checkmark" size={17} color={C.shell}/>
  </Animated.View>;
}

export function AnimatedAmount({value,size,compact}:{value:string;size:number;compact:boolean}) {
  const scale=useRef(new Animated.Value(1)).current;
  useEffect(()=>{
    scale.setValue(.94);
    const motion=Animated.spring(scale,{toValue:1,speed:26,bounciness:5,useNativeDriver:native});
    motion.start();
    return ()=>motion.stop();
  },[value,scale]);
  return <Animated.Text numberOfLines={1} adjustsFontSizeToFit style={[s.amount,{fontSize:size,lineHeight:compact?76:96,transform:[{scale}]}]}>{value}</Animated.Text>;
}

type Props={mode:string;amount:string;recipient:string;select:(name:string)=>void;memo:string;note:(value:string)=>void;insufficient:boolean;submit:()=>void;back:()=>void};
export function RecipientPicker({mode,amount,recipient,select,memo,note,insufficient,submit,back}:Props){
  const [query,setQuery]=useState('');
  const progress=useRef(new Animated.Value(0)).current;
  useEffect(()=>{
    const slide=Animated.timing(progress,{toValue:1,duration:260,useNativeDriver:native});
    slide.start();
    return ()=>slide.stop();
  },[progress]);
  const term=query.trim().replace(/^\$/,'').toLowerCase();
  const results=contacts.filter(([name,tag])=>`${name} ${tag}`.toLowerCase().includes(term));
  const disabled=!recipient||insufficient;
  return <Animated.View style={[ui.fill,{opacity:progress,transform:[{translateY:progress.interpolate({inputRange:[0,1],outputRange:[80,0]})}]}]}>
    <View style={[ui.page,s.panel]}>
      <View style={ui.split}>
        <Tap label="Close recipient picker" style={s.close} onPress={back}><Icon name="close-outline" size={30} color="white"/></Tap>
        <View style={[ui.fill,ui.center]}><Text numberOfLines={1} adjustsFontSizeToFit style={s.title}>{amount}</Text><Text style={s.caption}>Demo only</Text></View>
        <Tap label={`Simulate ${mode}`} disabled={disabled} onPress={submit} style={[s.confirm,disabled&&{opacity:.5}]}><Text style={s.darkText}>{mode}</Text></Tap>
      </View>
      <View style={s.line}><Text style={s.title}>To</Text>
        {recipient?<Tap label="Clear recipient" style={[ui.fill,ui.split]} onPress={()=>{select('');setQuery('');}}><Text style={s.selected}>{recipient}</Text><Icon name="close-circle" color={C.green}/></Tap>:
          <TextInput keyboardAppearance="dark" accessibilityLabel="Find a demo contact" value={query} onChangeText={setQuery} autoCapitalize="none" autoCorrect={false} style={s.input} placeholder="Demo name or $Cashtag" placeholderTextColor="#99999f"/>}
      </View>
      <View style={s.line}><Text style={s.title}>For</Text><TextInput keyboardAppearance="dark" accessibilityLabel="Note" value={memo} onChangeText={note} style={s.input} placeholder="Add a note" placeholderTextColor="#99999f"/></View>
      <View style={s.line}><Text style={s.title}>Send as</Text><Text style={[s.darkText,s.cash]}>Cash</Text></View>
      {insufficient&&<Text style={s.warning}>Add demo cash from Money before paying.</Text>}
    </View>
    <Body style={{gap:0}}>
      <Text style={s.section}>{term?'RESULTS':'SUGGESTED'} · FICTIONAL CONTACTS</Text>
      {!results.length&&<Text style={s.caption}>No demo contacts found. Try Maya or Jordan.</Text>}
      {results.map(([name,tag,color])=>{
        const checked=recipient===name;
        return <Tap key={tag} label={`${name}, $${tag}`} selected={checked} style={s.person} onPress={()=>{Keyboard.dismiss();select(checked?'':name);}}>
          {checked?<SelectionMark/>:<View style={s.check}/>}
          <View style={[ui.center,s.avatar,{backgroundColor:color}]}><Text style={s.title}>{name[0]}</Text></View>
          <View style={ui.fill}><Text style={s.title}>{name}</Text><Text style={s.caption}>${tag}</Text></View>
        </Tap>;
      })}
    </Body>
  </Animated.View>;
}
const s=StyleSheet.create({
  amount:{fontWeight:'700',textAlign:'center',letterSpacing:-2,color:'white'},panel:{paddingBottom:0},
  title:{fontSize:16,fontWeight:'600',color:'white'},caption:{fontSize:14,lineHeight:21,color:'#b5b5bb'},
  close:{height:48,width:74,justifyContent:'center'},confirm:{...ui.center,minWidth:74,minHeight:44,backgroundColor:C.green,borderRadius:24,paddingHorizontal:12},
  darkText:{color:C.shell,fontWeight:'700',fontSize:15},line:{...ui.row,minHeight:56,borderBottomWidth:1,borderColor:'#2a2a30'},
  input:{flex:1,minWidth:0,fontSize:16,color:'white',minHeight:44},selected:{color:C.green,fontSize:16,fontWeight:'600'},
  cash:{backgroundColor:C.green,paddingHorizontal:17,paddingVertical:7,borderRadius:20},warning:{color:'#ffafa6',marginVertical:8},
  section:{marginHorizontal:-20,paddingHorizontal:20,paddingVertical:10,backgroundColor:'#303035',color:'#ddd',fontSize:12,fontWeight:'700',letterSpacing:1,marginBottom:8},
  person:{...ui.row,minHeight:72},avatar:{width:44,height:44,borderRadius:22},check:{height:21,width:21,borderRadius:6,borderWidth:2,borderColor:'#626269'},checked:{backgroundColor:C.green,borderColor:C.green},
});
