import { useState, type ComponentProps, type ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text, TextInput, View, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { artwork, DesignArtwork } from './DesignArtwork';

export const C = {
  shell:'#19191c', surface:'#252528', control:'#38383d', line:'#36363b',
  ink:'#fafafa', muted:'#b4b4bb', faint:'#a5a5ae', white:'#ffffff',
  green:'#26e665', splash:'#00b944', verification:'#61d362', darkGreen:'#47e87c',
  purple:'#bb9aff', cyan:'#36d7ff', orange:'#ffb765', red:'#ff8589',
};
export type IconName = ComponentProps<typeof Ionicons>['name'];
const font = Platform.OS==='web' ? {fontFamily:'-apple-system, BlinkMacSystemFont, system-ui, sans-serif'} : {};
export const tx = StyleSheet.create({ title:{...font,color:C.ink,fontSize:25,fontWeight:'700',letterSpacing:-.55}, h2:{...font,color:C.ink,fontSize:21,fontWeight:'700',letterSpacing:-.35}, h3:{...font,color:C.ink,fontSize:17,fontWeight:'700',letterSpacing:-.25}, body:{...font,color:C.ink,fontSize:16,lineHeight:22}, muted:{...font,color:C.muted,fontSize:16,lineHeight:23}, small:{...font,color:C.muted,fontSize:14,lineHeight:20}, caps:{...font,color:C.muted,fontSize:12,fontWeight:'700',letterSpacing:1.3} });
export const ui = StyleSheet.create({ fill:{flex:1}, row:{flexDirection:'row',alignItems:'center',gap:12}, split:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:12}, card:{backgroundColor:C.surface,borderRadius:22,overflow:'hidden'}, center:{alignItems:'center',justifyContent:'center'}, stack:{gap:16}, page:{width:'100%',maxWidth:640,alignSelf:'center',paddingHorizontal:20,paddingBottom:30}, top:{width:'100%',maxWidth:640,alignSelf:'center',paddingLeft:20,paddingRight:7,minHeight:64,flexDirection:'row',alignItems:'center',justifyContent:'space-between',gap:8} });
const designIcons:Partial<Record<IconName,keyof typeof artwork>>={
  'chevron-back':'back','chevron-forward':'chevron','notifications-outline':'alert',
  'help-circle-outline':'help',close:'close','search-outline':'search',
  'lock-closed':'lock','locate-outline':'atm',keypad:'pin','help-circle':'cardSupport',
  'document-text':'article',
};
export function Icon({name,size=23,color=C.ink}:{name:IconName;size?:number;color?:string}) {
  const key=designIcons[name];
  if(key){
    const region=artwork[key];
    return <DesignArtwork region={region} width={size*region[2]/region[3]} fallback={name}/>;
  }
  return <Ionicons name={name} size={size} color={color}/>;
}
export function Tap({children,onPress,label,style,disabled,selected,checked}:{children:ReactNode;onPress:()=>void;label?:string;style?:StyleProp<ViewStyle>;disabled?:boolean;selected?:boolean;checked?:boolean}) {
  const [focused,setFocused]=useState(false);
  return <Pressable accessibilityRole={checked===undefined?'button':'checkbox'} accessibilityLabel={label} accessibilityState={{disabled,selected,checked}} disabled={disabled} onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} onPress={onPress} style={({pressed})=>[style,focused&&styles.focus,pressed&&styles.pressed]}>{children}</Pressable>;
}
export function Circle({name,label,onPress,color=C.ink}:{name:IconName;label:string;onPress:()=>void;color?:string}) { return <Tap style={styles.iconTap} label={label} onPress={onPress}><Icon name={name} color={color}/></Tap>; }
export function Button({label,onPress,fill=C.green,color,disabled,style,}:{label:string;onPress:()=>void;fill?:string;color?:string;disabled?:boolean;style?:StyleProp<ViewStyle>}) {
  const bright=[C.green,C.cyan,C.orange,C.verification].includes(fill);
  const backgroundColor=disabled?C.control:fill;
  const textColor=disabled?C.faint:color??(bright?C.shell:C.ink);
  return <Tap label={label} onPress={onPress} disabled={disabled} style={[styles.button,{backgroundColor},style]}><Text style={[tx.h3,styles.buttonLabel,{color:textColor}]}>{label}</Text></Tap>;
}
export function Header({title,onBack,onClose,action,centered=false,surface}:{title?:string;onBack?:()=>void;onClose?:()=>void;action?:ReactNode;centered?:boolean;surface?:string}) {
  return <View style={{backgroundColor:surface}}><View style={[ui.top,centered&&{paddingLeft:6,paddingRight:6}]}>
    {onBack ? <Circle name="chevron-back" label="Go back" onPress={onBack}/> : centered ? <View style={styles.spacer}/> : null}
    <Text accessibilityRole="header" style={[centered?tx.h3:tx.title,{flex:1,textAlign:centered?'center':'left'}]}>{title}</Text>
    {action ?? (onClose ? <Circle name="close" label="Close" onPress={onClose}/> : centered ? <View style={styles.spacer}/> : null)}
  </View></View>;
}
export function Body({children,style,surface}:{children:ReactNode;style?:StyleProp<ViewStyle>;surface?:string}) {return <ScrollView style={[ui.fill,{backgroundColor:surface}]} keyboardShouldPersistTaps="handled" contentContainerStyle={[ui.page,ui.stack,style]}>{children}</ScrollView>;}
export function Row({title,sub,icon,leading,end,onPress}:{title:string;sub?:string;icon?:IconName;leading?:ReactNode;end?:ReactNode;onPress?:()=>void}) {
  const inner=<>{leading??(icon&&<Icon name={icon}/>)}<View style={ui.fill}><Text style={tx.h3}>{title}</Text>{sub&&<Text style={tx.small}>{sub}</Text>}</View>{end??(onPress&&<Icon name="chevron-forward" color={C.faint} size={18}/>)}</>;
  return onPress?<Tap style={styles.row} onPress={onPress} label={sub?`${title}, ${sub}`:title}>{inner}</Tap>:<View style={styles.row}>{inner}</View>;
}
export function Check({label,on,toggle,side}:{label:string;on:boolean;toggle:()=>void;side?:ReactNode}) {
  return <View style={styles.checkRow}><Tap onPress={toggle} checked={on} label={label} style={styles.checkTap}><View style={[styles.check,on&&{backgroundColor:C.green,borderColor:C.green}]}>{on&&<Icon name="checkmark" size={18} color={C.shell}/>}</View><Text style={[tx.h3,ui.fill]}>{label}</Text></Tap>{side}</View>;
}
export function Input({label,search,style,...props}:TextInputProps&{label:string;search?:boolean}) {
  const [focus,setFocus]=useState(false);
  return <View style={[search?styles.search:styles.inputWrap,focus&&styles.inputFocus]}>{search&&<Icon name="search-outline" color={C.muted} size={18}/>}<TextInput keyboardAppearance="dark" {...props} accessibilityLabel={label} onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)} placeholder={props.placeholder??label} placeholderTextColor={C.faint} selectionColor={C.darkGreen} style={[search?styles.searchInput:styles.input,style]}/></View>;
}
export function Badge({label,bg=C.green,color=C.ink,size=42}:{label:string;bg?:string;color?:string;size?:number}) {return <View style={[ui.center,{height:size,width:size,borderRadius:size/2,backgroundColor:bg}]}><Text numberOfLines={1} style={{color,fontSize:size<40?12:16,fontWeight:'800'}}>{label}</Text></View>;}
const styles=StyleSheet.create({focus:{outlineWidth:2,outlineColor:C.green},pressed:{opacity:.72},buttonLabel:{fontSize:18,textAlign:'center'},button:{minHeight:49,paddingHorizontal:16,paddingVertical:10,borderRadius:100,alignItems:'center',justifyContent:'center'},iconTap:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'},spacer:{width:44},row:{minHeight:72,flexDirection:'row',alignItems:'center',gap:16,paddingHorizontal:18,paddingVertical:12,backgroundColor:C.surface},checkRow:{borderBottomWidth:1,borderColor:C.line,flexDirection:'row',alignItems:'center',paddingHorizontal:4},checkTap:{minHeight:67,gap:16,flex:1,flexDirection:'row',alignItems:'center'},check:{width:24,height:24,borderWidth:2.5,borderRadius:7,borderColor:'#bfbfbf',alignItems:'center',justifyContent:'center'},search:{flexDirection:'row',alignItems:'center',gap:8,backgroundColor:C.control,paddingHorizontal:16,borderRadius:24,minHeight:44,borderWidth:2,borderColor:'transparent'},searchInput:{...font,flex:1,minWidth:0,color:C.ink,fontSize:16,paddingVertical:8,minHeight:40},inputWrap:{minHeight:54,backgroundColor:C.control,borderWidth:2,borderColor:'transparent',borderRadius:8},inputFocus:{borderColor:C.darkGreen},input:{...font,flex:1,minWidth:0,minHeight:48,color:C.ink,fontSize:22,paddingHorizontal:12,paddingVertical:8} });
