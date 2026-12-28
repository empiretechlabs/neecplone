import { useEffect, useState } from 'react';
import { BackHandler, KeyboardAvoidingView, Modal, Platform, StyleSheet, Switch, Text, View, useWindowDimensions } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Account, Onboarding, type AccountPage, type OnboardPage, type Profile, type Preferences } from './Account';
import { Art, type ArtKind } from './Art';
import { artwork, DesignArtwork } from './DesignArtwork';
import { Explore, type ExplorePage } from './Explore';
import { debit, emptyLedger, money, parseAmount, record, type Entry, type Move } from './model';
import { Body, Button, C, Header, Icon, Input, Row, Tap, tx, ui } from './ui';

type Tab='money'|'card'|'payment'|'discover'|'activity';
type Page=Tab|AccountPage|OnboardPage|ExplorePage|'savings'|'bitcoin'|'tax'|'routing'|'transfer'|'entry';
const tabs: [Tab,string][]=[['money','Money'],['card','Cash Card'],['payment','Pay and Request'],['discover','Discover'],['activity','Activity']];
const account:AccountPage[]=['account','settings','notifications','security','edit','support'];
const onboarding:OnboardPage[]=['intro','contact','code','name','tag','zip','verify','identity'];
const explore:ExplorePage[]=['discover','offers','stocks','stock-search','stock-monthly','stock-learn','stock-order'];
const tools:{title:ArtKind;page:Page}[]=[{title:'Savings',page:'savings'},{title:'Buy bitcoin',page:'bitcoin'},{title:'Invest in stocks',page:'stocks'},{title:'Free tax filing',page:'tax'}];
const sampleProfile={first:'Demo',last:'Member',tag:'DemoMember'};
const keys=['1','2','3','4','5','6','7','8','9','.','0','delete'];

function TabGlyph({id,selected}:{id:Tab;selected:boolean}) {
  const regions={money:selected?artwork.bankOn:artwork.bankOff,card:selected?artwork.cardOn:artwork.cardOff,payment:artwork.pay,discover:selected?artwork.discoverOn:artwork.discoverOff,activity:artwork.activity};
  return <><DesignArtwork region={regions[id]} width={28} fallback={({money:'business-outline',card:'card-outline',payment:'cash-outline',discover:'search-outline',activity:'time-outline'} as const)[id]}/>{selected&&(id==='payment'||id==='activity')&&<View style={s.activeDot}/>}</>;
}

export default function App() {
  const [session,setSession]=useState(0);
  return <SafeAreaProvider><Wallet key={session} signOut={()=>setSession(n=>n+1)}/></SafeAreaProvider>;
}
function Wallet({signOut}:{signOut:()=>void}) {
  const {width,height}=useWindowDimensions();
  const [stack,setStack]=useState<Page[]>(['intro']);
  const screen=stack[stack.length-1];
  useEffect(()=>{
    if(screen!=='intro')return;
    const timer=setTimeout(()=>setStack(['contact']),1200);
    return ()=>clearTimeout(timer);
  },[screen]);
  const [ledger,setLedger]=useState(emptyLedger);
  const [profile,setProfile]=useState<Profile>(sampleProfile);
  const [prefs,setPrefs]=useState<Preferences>({'Email Notifications':true,Stock:true,'Security Lock':true,'Move money':true});
  const [amount,setAmount]=useState('0'),[mode,setMode]=useState<Move>('Add Cash'),[recipient,setRecipient]=useState(''),[memo,setMemo]=useState('');
  const [selected,setSelected]=useState<Entry|null>(null),[stock,setStock]=useState('Amazon');
  const [dialog,setDialog]=useState<{title:string;detail:string}|null>(null);
  const [activityQuery,setActivityQuery]=useState('');
  const show=(title:string,detail:string)=>setDialog({title,detail});
  const go=(p:Page)=>setStack(prev=>prev[0]==='intro'?[p]:prev[prev.length-1]===p?prev:[...prev,p]);
  const back=()=>setStack(prev=>prev.length>1?prev.slice(0,-1):prev);
  const tab=(t:Tab)=>setStack([t]);
  const active=tabs.some(t=>t[0]===screen)?screen:screen==='offers'?'discover':'money';
  const toggle=(key:string)=>setPrefs(p=>({...p,[key]:!p[key]}));
  useEffect(()=>{
    if(Platform.OS!=='android')return;
    const handle=BackHandler.addEventListener('hardwareBackPress',()=>{if(stack.length===1)return false;setStack(prev=>prev.slice(0,-1));return true;});
    return ()=>handle.remove();
  },[stack.length]);
  const cents=parseAmount(amount);
  function key(k:string) {setAmount(a=>{
    if(k==='delete')return a.slice(0,-1)||'0';
    if(k==='.')return a.includes('.')?a:a+'.';
    if(a==='0')return k;
    return /^\d{1,6}(\.\d{0,2})?$/.test(a+k)?a+k:a;
  });}
  function move(kind:Move,keep=false) {setMode(kind);setRecipient('');setMemo('');if(!keep)setAmount('0');go('transfer');}
  function submit() {
    if(!cents||(debit(mode)&&cents>ledger.balance)||((mode==='Pay'||mode==='Request')&&!recipient.trim()))return;
    const at=Date.now(),name=recipient.trim()||mode;
    setLedger(prev=>record(prev,{id:Math.max(at,(prev.entries[0]?.id??0)+1),kind:mode,name,memo:memo.trim()||undefined,cents,at}));
    setAmount('0');tab('activity');
  }
  function schedule() {const at=Date.now();setLedger(prev=>record(prev,{id:Math.max(at,(prev.entries[0]?.id??0)+1),kind:'Schedule',name:stock,cents:1000,at}));tab('activity');}
  const avatar=<Tap onPress={()=>go('account')} label="Your Account" style={s.avatarTarget}><DesignArtwork region={artwork.avatar} width={34} style={s.avatar} fallback="person-circle-outline"/></Tap>;
  const date=(at:number)=>new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric'}).format(new Date(at));
  let content;
  if(onboarding.includes(screen as OnboardPage)) content=<Onboarding screen={screen as OnboardPage} profile={profile} setProfile={setProfile} go={go} back={back} close={()=>tab('money')} info={show}/>;
  else if(account.includes(screen as AccountPage)) content=<Account key={screen} screen={screen as AccountPage} profile={profile} setProfile={setProfile} preferences={prefs} toggle={toggle} go={go} back={back} close={()=>tab(tabs.some(t=>t[0]===stack[0])?stack[0] as Tab:'money')} info={show} signOut={signOut}/>;
  else if(explore.includes(screen as ExplorePage)) content=<Explore key={screen} screen={screen as ExplorePage} go={go} back={back} avatar={avatar} info={show} schedule={schedule} stockName={stock} pick={name=>{setStock(name);go('stock-order');}}/>;
  else if(screen==='money') content=<><Header title="Money" action={avatar}/><Body style={s.moneyBody}>
    <View style={[ui.card,s.balance]}><View style={ui.split}><Text style={tx.h3}>Cash Balance</Text><Tap label="Account and routing" onPress={()=>go('routing')} style={s.shortLink}><Text style={tx.small}>Account &amp; Routing</Text><DesignArtwork region={artwork.routing} width={12} fallback="chevron-forward"/></Tap></View><Text accessibilityLabel={`Cash balance ${money(ledger.balance)}`} style={s.balanceValue}>{money(ledger.balance)}</Text>
      <View style={[ui.row,s.actions]}><Button label="Add Cash" fill={C.shell} onPress={()=>move('Add Cash')} style={ui.fill}/><Button label="Cash Out" fill={C.shell} onPress={()=>move('Cash Out')} style={ui.fill}/></View>
    </View>
    <View style={s.tiles}>{tools.map(({title,page})=><Tap key={page} label={title} onPress={()=>go(page)} style={[ui.card,s.moneyTile]}><View style={[ui.split,s.tileHeading]}><Text style={[tx.h3,ui.fill]}>{title}</Text><DesignArtwork region={artwork.chevron} width={11} fallback="chevron-forward"/></View>{title==='Savings'?<View style={s.savingsArt}><Art kind={title}/><Text style={s.savingsValue}>{money(ledger.savings)}</Text><Text style={tx.small}>Save for a goal</Text></View>:<View style={s.art}><Art kind={title}/></View>}</Tap>)}</View>
  </Body></>;
  else if(screen==='card') content=<><Header title="Cash Card" action={avatar}/><Body>
    <View style={[ui.card,s.visa]}><Tap style={s.cardDetails} label="Card details" onPress={()=>show('Cash Card','This is a sample card. No real card number or security code is available.')}><DesignArtwork region={artwork.cardEye} width={27} fallback="eye-outline"/></Tap><View style={ui.split}><Text style={tx.muted}>•••• 0000</Text><DesignArtwork region={artwork.visa} width={74}/></View></View>
    <View style={ui.card}><Row title="Preparing Cash Card" sub="Arrives Soon" leading={<DesignArtwork region={artwork.preparing} width={30} fallback="card-outline"/>}/></View>
    <Tap label="Explore offers, Instant savings" onPress={()=>go('offers')} style={[ui.card,ui.row,s.offerCard]}>
      <DesignArtwork region={artwork.offerLogos} width={104} fallback="pricetags-outline"/>
      <View style={ui.fill}><Text style={tx.h3}>Explore offers</Text><Text style={tx.muted}>Instant savings</Text></View><Icon name="chevron-forward" size={19}/>
    </Tap>
    <View style={{marginHorizontal:-20}}><Row title="Add Card To Apple Pay" leading={<DesignArtwork region={artwork.applePay} width={27} fallback="add-circle-outline"/>} onPress={()=>show('Apple Pay','Wallet integration is not available in this demo.')}/><Row title="Round Ups" leading={<DesignArtwork region={artwork.roundUps} width={27} fallback="arrow-up-circle-outline"/>} end={<View style={ui.row}><Text style={tx.small}>{prefs['Round Ups']?'On':'Off'}</Text><Icon name="chevron-forward" size={17}/></View>} onPress={()=>toggle('Round Ups')}/><Row title="Lock Card" icon="lock-closed" end={<Switch accessibilityLabel="Lock demo card" accessibilityRole="switch" value={!!prefs['Lock Card']} onValueChange={()=>toggle('Lock Card')} trackColor={{true:C.green,false:'#c9ccc9'}}/>}/><Row title="Find an ATM" icon="locate-outline" onPress={()=>show('Find an ATM','This prototype does not request your location.')}/><Row title="Change PIN" icon="keypad" onPress={()=>show('Change PIN','A real card PIN is not required or collected.')}/><Row title="Cash Card Support" icon="help-circle" onPress={()=>go('support')}/></View>
  </Body></>;
  else if(screen==='payment'||screen==='transfer') {
    const payment=screen==='payment';
    const details=!payment&&(mode==='Pay'||mode==='Request');
    const insufficient=!payment&&debit(mode)&&cents>ledger.balance;
    const fullBalance=(ledger.balance/100).toFixed(2);
    const canSelectAll=mode==='Cash Out'&&ledger.balance>0&&parseAmount(fullBalance)===ledger.balance;
    const shortcuts=canSelectAll?[10,25,50,'All']:[10,25,50,100];
    const display=details?money(cents):`$${amount}`;
    const compact=height<740;
    const amountSize=Math.min(compact?62:80,(Math.min(width,480)-56)/(display.length*.62));
    content=<KeyboardAvoidingView style={ui.fill} behavior={Platform.OS==='ios'?'padding':undefined}>
      {payment?<Header action={avatar}/>:<Header title={mode} centered onBack={back}/>}
      <Body key={screen} style={[s.transferBody,compact&&{gap:12}]}>
        <View style={s.amountBlock}>
          <Text accessibilityLabel={`Amount ${display}`} numberOfLines={1} adjustsFontSizeToFit style={[s.amount,{fontSize:amountSize,lineHeight:compact?76:96}]}>{display}</Text>
          <Text style={[tx.small,s.center]}>{money(ledger.balance)} available</Text>
        </View>
        {details?<View style={s.fields}>
          <View style={s.field}><Text style={tx.h3}>To</Text><View style={ui.fill}><Input label="Demo $Cashtag" style={s.fieldInput} autoCapitalize="none" value={recipient} onChangeText={setRecipient}/></View></View>
          <View style={s.field}><Text style={tx.h3}>For</Text><View style={ui.fill}><Input label="Add a note (optional)" style={s.fieldInput} value={memo} onChangeText={setMemo}/></View></View>
        </View>:<>
          {!payment&&<View style={s.quick}>{shortcuts.map(n=>{
            const all=n==='All';
            const selected=amount===(all?fullBalance:String(n));
            return <Tap key={n} label={all?'All available cash':`$${n}`} selected={selected} onPress={()=>setAmount(all?fullBalance:String(n))} style={[s.preset,selected&&s.selectedPreset]}>
              <Text style={[tx.h3,selected&&{color:C.white}]}>{all?'All':`$${n}`}</Text>
            </Tap>;
          })}</View>}
          <View style={s.keys}>{keys.map(k=><Tap key={k} label={k==='delete'?'Delete digit':k==='.'?'Decimal point':k} onPress={()=>key(k)} style={[s.key,{height:Math.max(48,Math.min(78,height*.078))}]}>
            {k==='delete'?<Icon name="backspace-outline" size={26}/>:<Text style={s.keyText}>{k}</Text>}
          </Tap>)}</View>
        </>}
        <View style={s.transferFooter}>
          {payment?<View style={ui.row}>
            <Button label="Request" fill={C.shell} disabled={!cents} style={[ui.fill,s.transferButton]} onPress={()=>move('Request',true)}/>
            <Button label="Pay" disabled={!cents} style={[ui.fill,s.transferButton]} onPress={()=>move('Pay',true)}/>
          </View>:<Button label={cents?`${mode} ${money(cents)}`:mode} style={s.transferButton} onPress={submit} disabled={!cents||insufficient||(details&&!recipient.trim())}/>}
          {insufficient?<Text accessibilityRole="alert" style={[tx.small,s.center,{color:C.red}]}>Not enough demo cash. Add cash from Money first.</Text>:<Text style={[tx.small,s.center]}>Demo only · No money will move.</Text>}
        </View>
      </Body>
    </KeyboardAvoidingView>;
  }
  else if(screen==='activity') {
    const filtered=ledger.entries.filter(e=>`${e.name} ${e.kind} ${e.memo??''}`.toLowerCase().includes(activityQuery.trim().toLowerCase()));
    content=<><Header title="Activity" action={avatar}/><Body><Input label="Search activity" search value={activityQuery} onChangeText={setActivityQuery}/>{filtered.length?<View style={ui.card}>{filtered.map(e=><Row key={e.id} title={e.name} sub={`${e.kind} · ${date(e.at)}`} icon={e.kind==='Schedule'?'calendar-outline':'swap-vertical-outline'} onPress={()=>{setSelected(e);go('entry');}} end={<Text style={tx.h3}>{e.kind==='Add Cash'?'+':debit(e.kind)?'−':''}{money(e.cents)}</Text>}/>)}</View>:<View style={[ui.card,s.placeholder]}><Icon name="time-outline" size={42} color={C.muted}/><Text style={tx.h2}>{ledger.entries.length?'No matching activity':'No activity yet'}</Text><Text style={[tx.small,s.center]}>{ledger.entries.length?'Try a different search.':'Demo transactions you make here will appear here.'}</Text></View>}</Body></>;
  }
  else if(screen==='entry'&&selected) content=<><Header title="Activity details" onBack={back} centered/><Body><View style={[ui.card,s.placeholder]}><Icon name="checkmark-circle" color={C.darkGreen} size={52}/><Text style={s.balanceValue}>{money(selected.cents)}</Text><Text style={tx.h2}>{selected.name}</Text><Text style={tx.muted}>{selected.kind} · {date(selected.at)}</Text>{selected.memo&&<Text style={tx.body}>{selected.memo}</Text>}<Text style={tx.small}>Simulated transaction</Text></View></Body></>;
  else if(screen==='savings') content=<><Header title="Savings" centered onBack={back}/><Body><View style={[ui.card,s.placeholder]}><Art kind="Savings"/><Text style={s.balanceValue}>{money(ledger.savings)}</Text><Text style={tx.h2}>Save for a goal</Text><Text style={[tx.muted,s.center]}>Move your demo cash into savings and track your progress.</Text><Button label="Add to Savings" onPress={()=>move('Save')}/></View></Body></>;
  else if(screen==='bitcoin') content=<><Header title="Bitcoin" centered onBack={back}/><Body><View style={[ui.card,s.placeholder]}><View style={{width:190,height:125}}><Art kind="Buy bitcoin"/></View><Text style={tx.title}>Buy bitcoin</Text><Text style={[tx.muted,s.center]}>Preview the onboarding screens. No bitcoin will be purchased or transferred.</Text><Button label="Buy bitcoin" fill={C.cyan} onPress={()=>go('verify')}/></View></Body></>;
  else if(screen==='tax') content=<><Header title="Free tax filing" centered onBack={back}/><Body><View style={[ui.card,s.placeholder]}><View style={{width:190,height:125}}><Art kind="Free tax filing"/></View><Text style={tx.title}>Free tax filing</Text><Text style={[tx.muted,s.center]}>This is a UI demonstration. Tax forms are not collected or filed.</Text></View></Body></>;
  else content=<><Header title="Account & Routing" centered onBack={back}/><Body><View style={ui.card}><Row title="Routing number" sub="Demo only • Not available" icon="business-outline"/><Row title="Account number" sub="Demo only • Not available" icon="card-outline"/></View></Body></>;
  const greenSplash=screen==='intro';
  const white=['contact','code','name','tag','zip','verify','identity','discover','offers','stock-search','stock-order','payment','transfer'].includes(screen);
  const showTabs=tabs.some(t=>t[0]===screen)||['offers','stocks','stock-search','stock-monthly','stock-learn'].includes(screen);
  const whiteHeader=white||['notifications','security','stocks','stock-monthly','stock-learn'].includes(screen);
  return <SafeAreaView style={[ui.fill,{backgroundColor:greenSplash?C.splash:whiteHeader?C.white:screen==='card'?C.surface:C.shell}]} edges={showTabs?['top','left','right']:['top','left','right','bottom']}><StatusBar style={greenSplash?'light':'dark'}/>
    {Platform.OS==='web'&&!greenSplash&&<View style={{height:width<600?44:20}}/>}
    {content}
    {showTabs&&<SafeAreaView style={s.nav} edges={['bottom']}><View style={s.navInner}>{tabs.map(([id,label])=><Tap key={id} label={label} selected={id===active} onPress={()=>tab(id)} style={s.navItem}><TabGlyph id={id} selected={id===active}/></Tap>)}</View></SafeAreaView>}
    <Modal animationType="none" transparent visible={!!dialog} onRequestClose={()=>setDialog(null)}><View style={s.overlay}><View style={[ui.card,s.dialog]} accessibilityViewIsModal><Text accessibilityRole="header" style={tx.h2}>{dialog?.title}</Text><Text style={tx.muted}>{dialog?.detail}</Text><Button label="Done" onPress={()=>setDialog(null)}/></View></View></Modal>
  </SafeAreaView>;
}
const s=StyleSheet.create({
  avatarTarget:{height:44,width:44,alignItems:'center',justifyContent:'center',borderRadius:22},
  avatar:{borderRadius:17,backgroundColor:'#a59c8f'},
  moneyBody:{paddingTop:20,gap:16},
  balance:{borderRadius:17,paddingHorizontal:16,paddingTop:7,paddingBottom:16,minHeight:203},
  shortLink:{minHeight:44,flexDirection:'row',alignItems:'center',gap:7,flexShrink:1},
  balanceValue:{color:C.ink,fontSize:42,lineHeight:49,fontWeight:'700',letterSpacing:-1.55},
  actions:{marginTop:38,gap:16},
  tiles:{flexDirection:'row',flexWrap:'wrap',gap:16},
  moneyTile:{flexGrow:1,flexBasis:'46%',minWidth:128,minHeight:182,padding:16,borderRadius:17,justifyContent:'space-between',gap:7},
  tileHeading:{minHeight:26,gap:6},
  art:{marginHorizontal:-8,marginBottom:-8,alignItems:'center'},
  savingsArt:{gap:4,alignItems:'flex-start'},
  savingsValue:{fontSize:24,fontWeight:'700',lineHeight:27,letterSpacing:-.5,color:C.ink},
  visa:{height:218,padding:16,justifyContent:'space-between',borderRadius:24,boxShadow:'0px 5px 8px rgba(0,0,0,0.12)'},
  cardDetails:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center',alignSelf:'flex-end',margin:-8},
  offerCard:{minHeight:98,paddingHorizontal:18},
  placeholder:{minHeight:230,padding:24,alignItems:'center',justifyContent:'center',gap:14},
  center:{textAlign:'center'},
  transferBody:{flexGrow:1,justifyContent:'center',maxWidth:480,paddingVertical:16,paddingBottom:16,gap:26},
  amountBlock:{alignItems:'center',gap:4},
  amount:{width:'100%',color:C.ink,textAlign:'center',textAlignVertical:'center',fontWeight:'700',letterSpacing:-1.8,fontVariant:['tabular-nums']},
  keys:{flexDirection:'row',flexWrap:'wrap',justifyContent:'center'},
  key:{flexBasis:'33.33%',alignItems:'center',justifyContent:'center',borderRadius:24},
  keyText:{fontSize:28,color:C.ink,fontWeight:'600',fontVariant:['tabular-nums']},
  quick:{flexDirection:'row',gap:8},
  preset:{flex:1,minHeight:44,borderRadius:24,backgroundColor:C.shell,alignItems:'center',justifyContent:'center'},
  selectedPreset:{backgroundColor:C.ink},
  fields:{borderTopWidth:1,borderColor:C.line},
  field:{flexDirection:'row',alignItems:'center',gap:14,minHeight:66,borderBottomWidth:1,borderColor:C.line},
  fieldInput:{fontSize:17},
  transferFooter:{gap:12},
  transferButton:{minHeight:54},
  nav:{backgroundColor:C.white,borderTopWidth:1,borderColor:C.line,boxShadow:'0px -5px 9px rgba(0,0,0,0.025)'},
  navInner:{width:'100%',maxWidth:850,alignSelf:'center',flexDirection:'row',paddingHorizontal:11,paddingTop:3,paddingBottom:Platform.OS==='web'?12:3},
  navItem:{minHeight:51,flex:1,justifyContent:'center',alignItems:'center',borderRadius:12},
  activeDot:{position:'absolute',bottom:5,width:4,height:4,borderRadius:2,backgroundColor:C.ink},
  overlay:{flex:1,padding:20,alignItems:'center',justifyContent:'center',backgroundColor:'rgba(0,0,0,.36)'},
  dialog:{width:'100%',maxWidth:410,padding:23,gap:17}
});
