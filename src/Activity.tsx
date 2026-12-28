import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { debit, money, type Entry } from './model';
import { Body, Button, C, Header, Icon, Input, Tap, tx, ui } from './ui';
import { DesignArtwork, artwork } from './DesignArtwork';

const colors = ['#6746cf','#007f85','#b64462','#3263b9','#ac501a'];
const labels = {
  Pay:'Payment sent', Request:'Requested', Schedule:'Stock order',
  'Add Cash':'Added to cash balance', 'Cash Out':'Transfer to bank', Save:'Moved to savings',
};
const pending = (e:Entry) => e.kind==='Request'||e.kind==='Schedule';
const signed = (e:Entry) => (e.kind==='Add Cash'?'+':debit(e.kind)?'−':'')+money(e.cents);
const shortDate = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'});
const fullDate = new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',hour:'numeric',minute:'2-digit'});

function Mark({entry,size=48}:{entry:Entry;size?:number}) {
  const person=entry.kind==='Pay'||entry.kind==='Request';
  const name=entry.name.replace(/^\$/,'');
  const initials=name.split(/\s+/).slice(0,2).map(word=>word[0]).join('').toUpperCase();
  const color=colors[(name.charCodeAt(0)||0)%colors.length];
  if(entry.kind==='Save')return <DesignArtwork region={artwork.savings} width={size}/>;
  return <View style={[ui.center,{width:size,height:size,borderRadius:size/2,backgroundColor:person?color:entry.kind==='Schedule'?C.purple:C.green}]}>
    {person?<Text style={{color:C.white,fontWeight:'700',fontSize:size*.36}}>{initials}</Text>:
      <Icon name={entry.kind==='Schedule'?'trending-up':entry.kind==='Cash Out'?'arrow-up':'arrow-down'} color={C.white} size={size*.56}/>}
  </View>;
}

type Props={
  entries:Entry[];
  avatar:ReactNode;
  query:string|null;
  search:(value:string|null)=>void;
  open:(entry:Entry)=>void;
  pay:()=>void;
};

export function Activity({entries,avatar,query,search,open,pay}:Props) {
  const recent=entries.filter(e=>e.kind==='Pay'||e.kind==='Request');
  const contacts=Array.from(new Map(recent.map(e=>[e.name,e])).values()).slice(0,10);
  const term=query?.trim().toLowerCase()??'';
  const matches=entries.filter(e=>[e.name,e.memo,e.kind,labels[e.kind],signed(e),shortDate.format(e.at)]
    .some(value=>value?.toLowerCase().includes(term)));
  const sections=[
    {title:'Pending',items:matches.filter(pending)},
    {title:'Completed',items:matches.filter(e=>!pending(e))},
  ];
  return <>
    <Header title="Activity" action={<View style={styles.actions}>
      <Tap label={query===null?'Search activity':'Close search'} style={styles.action} onPress={()=>search(query===null?'':null)}>
        <Icon name={query===null?'search':'close'} size={23}/>
      </Tap>
      {avatar}
    </View>}/>
    <Body style={styles.feed}>
      {query!==null?<View style={styles.search}>
        <Input search autoFocus label="Search activity" placeholder="Search names, notes or amounts" value={query} onChangeText={search}/>
      </View>:<ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.people} style={{flexGrow:0}}>
        <Tap label="New payment" style={styles.contact} onPress={pay}>
          <View style={[styles.add,ui.center]}><Icon name="add" color={C.shell} size={30}/></View>
          <Text style={tx.small}>New</Text>
        </Tap>
        {contacts.map(e=><Tap key={e.name} label={`Activity with ${e.name}`} style={styles.contact} onPress={()=>search(e.name)}>
          <Mark entry={e} size={52}/><Text numberOfLines={1} style={tx.small}>{e.name.split(' ')[0]}</Text>
        </Tap>)}
      </ScrollView>}
      {sections.map(({title,items})=>items.length>0&&<View key={title}>
        <Text accessibilityRole="header" style={[tx.caps,styles.section]}>{title.toUpperCase()}</Text>
        {items.map(e=>{
          const subtitle=e.memo||labels[e.kind];
          return <Tap key={e.id} label={`${e.name}, ${subtitle}, ${signed(e)}, ${shortDate.format(e.at)}`} onPress={()=>open(e)} style={styles.row}>
            <Mark entry={e}/>
            <View style={[ui.fill,styles.copy]}>
              <Text numberOfLines={1} style={tx.h3}>{e.name}</Text>
              <Text numberOfLines={1} style={tx.small}>{subtitle}</Text>
            </View>
            <View style={styles.trailing}>
              <Text style={[tx.h3,styles.value,e.kind==='Add Cash'&&{color:C.darkGreen}]}>{signed(e)}</Text>
              <Text style={tx.small}>{e.kind==='Schedule'?'Scheduled':shortDate.format(e.at)}</Text>
            </View>
          </Tap>;
        })}
      </View>)}
      {!matches.length&&<View style={styles.empty}>
        <Icon name="time-outline" size={42} color={C.faint}/>
        <Text style={tx.h2}>{term?'No matching activity':'No activity yet'}</Text>
        <Button fill={C.control} label={term?'Clear search':'New payment'} onPress={term?()=>search(null):pay}/>
      </View>}
      <Text style={[tx.small,styles.notice]}>Demo activity · No real money moves</Text>
    </Body>
  </>;
}

export function ActivityDetails({entry,back}:{entry:Entry;back:()=>void}) {
  const status=entry.kind==='Schedule'?'Scheduled':pending(entry)?'Pending':'Completed';
  return <>
    <Header title="Activity details" centered onBack={back}/>
    <Body style={styles.details}>
      <View style={styles.summary}>
        <Mark entry={entry} size={72}/>
        <Text style={[tx.h2,styles.center]}>{entry.name}</Text>
        <Text adjustsFontSizeToFit numberOfLines={1} style={styles.amount}>{signed(entry)}</Text>
        <Text style={tx.muted}>{labels[entry.kind]}</Text>
      </View>
      <View style={styles.info}>
        {[['Status',status],['Date',fullDate.format(entry.at)],['Note',entry.memo]].map(([key,value])=>value&&
          <View key={key} style={ui.split}><Text style={tx.muted}>{key}</Text><Text style={[tx.body,styles.detailValue]}>{value}</Text></View>)}
      </View>
      <Text style={[tx.small,styles.center]}>Simulated transaction · No money moved</Text>
      <Button label="Done" fill={C.control} onPress={back}/>
    </Body>
  </>;
}

const styles=StyleSheet.create({
  actions:{flexDirection:'row',gap:4},action:{width:44,height:44,alignItems:'center',justifyContent:'center',borderRadius:22},
  feed:{paddingHorizontal:0,gap:0},search:{paddingHorizontal:20,paddingBottom:16},
  people:{paddingHorizontal:12,paddingTop:10,paddingBottom:20,gap:8},
  contact:{width:68,alignItems:'center',gap:7,borderRadius:16},
  add:{width:52,height:52,borderRadius:26,backgroundColor:C.green},
  section:{backgroundColor:C.surface,paddingHorizontal:20,paddingVertical:13},
  row:{flexDirection:'row',alignItems:'center',paddingHorizontal:20,paddingVertical:14,gap:14,minHeight:80},
  copy:{gap:4,minWidth:0},trailing:{alignItems:'flex-end',gap:4},value:{fontVariant:['tabular-nums']},
  empty:{alignItems:'center',gap:16,paddingVertical:64},notice:{textAlign:'center',paddingVertical:24},
  details:{maxWidth:520,gap:24},summary:{paddingTop:36,alignItems:'center',gap:12},
  center:{textAlign:'center'},amount:{...tx.title,fontSize:46,letterSpacing:-1.5},
  info:{backgroundColor:C.surface,borderRadius:20,padding:20,gap:18},detailValue:{flex:1,textAlign:'right',fontWeight:'600'},
});
