import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { artwork, DesignArtwork, ProfilePhoto } from './DesignArtwork';
import { Body, Button, C, Check, Circle, Header, Input, Row, Tap, tx, ui, type IconName } from './ui';

export type AccountPage = 'account'|'settings'|'notifications'|'security'|'edit'|'support';
export type OnboardPage = 'intro'|'contact'|'code'|'name'|'tag'|'zip'|'verify'|'identity';
export type Profile = { first:string; last:string; tag:string };
export type Preferences = Record<string,boolean>;
type AccountProps = { screen:AccountPage; profile:Profile; setProfile:(p:Profile)=>void; preferences:Preferences; toggle:(key:string)=>void; go:(p:AccountPage|OnboardPage)=>void; back:()=>void; close:()=>void; info:(title:string,detail:string)=>void; signOut:()=>void };
const help=['Can’t Access Old Account','Security & Privacy','View Your Limits','Provide Requested Documentation','Sponsored Accounts','$Cashtags','Cash for Business','Loyalty Points and Rewards','FDIC Insurance'];
const topRows:[string,IconName,AccountPage?][]=[['Personal','person','edit'],['Linked Banks','link'],['Security & Privacy','shield-checkmark','security'],['Favorites','star'],['Family','people'],['Limits','triangle'],['Notifications','notifications','notifications'],['Documents','document-text'],['Support','help-circle','support']];
const accountIcons=[artwork.personal,artwork.banks,artwork.security,artwork.star,artwork.family,artwork.limits,artwork.notices,artwork.documents,artwork.support] as const;
export function Account({screen,profile,setProfile,preferences,toggle,go,back,close,info,signOut}:AccountProps) {
  const [draft,setDraft]=useState(profile);
  if(screen==='account') return <><Header title="Your Account" onClose={close}/><Body>
    <View style={[ui.card,s.profileCard]}><View style={ui.split}><Tap style={s.profileAction} label="Demo QR code" onPress={()=>info('Your $Cashtag',`$${profile.tag} · Demo profile`)}><DesignArtwork region={artwork.qr} width={27} fallback="qr-code-outline"/></Tap><Tap style={s.profileAction} label="Share profile" onPress={()=>info('Share profile',`$${profile.tag} is a demo profile.`)}><DesignArtwork region={artwork.share} width={27} fallback="share-outline"/></Tap></View>
    <View style={[s.center,{marginTop:-34}]}><ProfilePhoto size={84}/><Text style={tx.h2}>{profile.first} {profile.last}</Text><Text style={tx.small}>${profile.tag}</Text></View>
    <Button label="Edit Profile" fill={C.shell} onPress={()=>go('edit')}/></View>
    <View style={ui.card}><Row title="Invite friends" sub="Get $5" leading={<DesignArtwork region={artwork.invite} width={50} fallback="add-circle"/>} onPress={()=>info('Invite friends','Referral rewards are not available in this demo.')}/></View>
    <Text style={[tx.caps,s.groupLabel]}>ACCOUNT & SETTINGS</Text><View style={{marginHorizontal:-20}}>{topRows.map(([title,icon,next],i)=><Row key={title} title={title} icon={icon} leading={accountIcons[i]&&<DesignArtwork region={accountIcons[i]} width={26} fallback={icon}/>} onPress={()=>next?go(next):info(title,'This account uses simulated data. No personal or banking information is collected.')} end={title==='Favorites'?<Text style={[s.green,{backgroundColor:'#e5fbec',paddingHorizontal:12,paddingVertical:5,borderRadius:18}]}>New</Text>:undefined}/>)}</View>
    <Button label="Account & Settings" fill={C.white} onPress={()=>go('settings')}/><Button label="Sign Out" fill={C.white} color={C.red} onPress={signOut}/>
    <Text style={[tx.small,s.centerText]}>Cash App’s Privacy Notice, Terms of Service, and Open Source Software</Text><Text style={[tx.small,s.centerText]}>Unofficial UI demo · Not affiliated with Cash App</Text>
  </Body></>;
  if(screen==='settings'||screen==='support') return <><Header onBack={back} onClose={close}/><Body><View style={s.intro}><Text style={s.heroTitle}>{screen==='settings'?'Account & Settings':'Support'}</Text><Text style={tx.muted}>Learn how to manage your info, profile, and security settings.</Text></View><View style={ui.card}>{help.map(x=><Row key={x} title={x} icon="document-text" onPress={()=>x==='Security & Privacy'?go('security'):info(x,'This help topic is shown for the UI demo. No changes are made to a real account.')}/>)}</View></Body></>;
  if(screen==='notifications') return <><Header title="Notifications" onBack={back} centered surface={C.white}/><Body surface={C.shell} style={s.settingsBody}><View style={s.settingsPanel}>{['Push Notifications','Email Notifications','Text Notifications'].map(x=><Check key={x} label={x} on={!!preferences[x]} toggle={()=>toggle(x)}/>)}</View><View style={s.settingsPanel}>{['Cash Team Notifications','Square Offers and Rewards','Stock','Bitcoin'].map(x=><Check key={x} label={x} on={!!preferences[x]} toggle={()=>toggle(x)} side={x==='Stock'||x==='Bitcoin'?<Tap label={`Manage ${x} alerts`} onPress={()=>info(`${x} notifications`,preferences[x]?'Sample alerts are enabled for this session.':'Sample alerts are off for this session.')} style={s.manage}><Text style={s.green}>Manage</Text></Tap>:undefined}/>)}</View></Body></>;
  if(screen==='security') return <><Header title="Security & Privacy" centered onBack={back} surface={C.white}/><Body surface={C.shell} style={s.settingsBody}><Text style={[tx.caps,s.securityLabel]}>SECURITY</Text><View style={[s.settingsPanel,s.section]}><View style={ui.split}><Text style={tx.h2}>Security Lock</Text><Tap label="Toggle Security Lock" selected={!!preferences['Security Lock']} onPress={()=>toggle('Security Lock')} style={s.outline}><Text style={s.green}>{preferences['Security Lock']?'On':'Off'}</Text></Tap></View><Text style={tx.muted}>Require a PIN to move money or unlock the app after 5 min of inactivity</Text>{['Move money','Unlock the app'].map(x=><Check key={x} label={x} on={!!preferences[x]} toggle={()=>toggle(x)}/>)}<Button label="Change Cash PIN" color={C.darkGreen} fill={C.white} onPress={()=>info('Change Cash PIN','No real PIN is needed or collected by this demo.')}/></View><View style={[s.settingsPanel,s.section]}><Text style={tx.h2}>Your Devices (1)</Text><Text style={tx.muted}>These are devices that are signed in to your Cash App account</Text><Row title="iPhone (this device)" sub="CA, United States • Active now" icon="phone-portrait-outline"/><Button label="View all" color={C.darkGreen} fill={C.white} onPress={()=>info('Your devices','One simulated device is listed.')}/></View></Body></>;
  return <><Header title="Edit Profile" centered onBack={back}/><Body><Input label="First Name" value={draft.first} onChangeText={first=>setDraft({...draft,first})}/><Input label="Last Name" value={draft.last} onChangeText={last=>setDraft({...draft,last})}/><Input label="$Cashtag" value={draft.tag} onChangeText={tag=>setDraft({...draft,tag:tag.replace(/[^a-zA-Z0-9]/g,'')})}/><Button label="Save" disabled={!draft.first.trim()||draft.tag.length<3} onPress={()=>{setProfile({first:draft.first.trim(),last:draft.last.trim(),tag:draft.tag});back();}}/></Body></>;
}

type IntroProps = { screen:OnboardPage; profile:Profile; setProfile:(p:Profile)=>void; go:(p:OnboardPage)=>void; close:()=>void; back:()=>void; info:(title:string,detail:string)=>void };
export function Onboarding({screen,profile,setProfile,go,close,back,info}:IntroProps) {
  const [phone,setPhone]=useState(false),[contact,setContact]=useState(''),[code,setCode]=useState(''),[zip,setZip]=useState(''),[name,setName]=useState({first:'',last:''}),[tag,setTag]=useState('');
  const [signup,setSignup]=useState(false);
  const demoContact=phone?'(555) 010-0000':'demo@example.com';
  if(screen==='intro') return <View style={[ui.fill,s.splash]}><Tap label="Start Cash App UI demo" style={[ui.center,ui.fill]} onPress={()=>go('contact')}><DesignArtwork region={artwork.wordmark} width={202}/></Tap></View>;
  if(screen==='verify'||screen==='identity') return <><Header onClose={close}/><Body style={{flexGrow:1,justifyContent:screen==='verify'?'center':'flex-start',paddingHorizontal:24}}>
    <View style={screen==='verify'?s.center:s.intro}><DesignArtwork region={screen==='verify'?artwork.verifyShield:artwork.idShield} width={61} fallback={screen==='verify'?'shield-checkmark':'lock-closed'}/>
    <Text style={[screen==='verify'?tx.h2:tx.title,screen==='verify'&&s.centerText]}>{screen==='verify'?'To keep your account safe, verification is required to buy, send, and receive bitcoin on Cash App.':'Verify your identity with a photo of your ID and face to continue'}</Text>
    {screen==='identity'&&<Text style={tx.muted}>This is a preview of the verification screen. No photos, documents, or biometric information are collected.</Text>}</View>
  </Body><View style={s.bottom}><Button label={screen==='verify'?'Verify identity':'Continue'} fill={screen==='verify'?C.cyan:C.verification} color={C.white} onPress={()=>screen==='verify'?go('identity'):info('Verification preview complete','No identity verification was performed.')}/></View></>;
  const config={
    contact:{title:phone?'Enter your phone number':'Enter your email', valid:contact.trim()===demoContact, next:()=>go('code')},
    code:{title:`Enter the demo code for ${demoContact}`, valid:code==='123456',next:()=>signup?go('name'):close()},
    name:{title:"What's your name",valid:!!name.first.trim()&&!!name.last.trim(),next:()=>go('tag')},
    tag:{title:'Choose a $Cashtag',valid:tag.length>=3,next:()=>go('zip')},
    zip:{title:'Please enter your ZIP Code',valid:/^\d{5}$/.test(zip),next:()=>{setProfile({first:name.first||profile.first,last:name.last||profile.last,tag:tag||profile.tag});close();}},
  }[screen];
  return <KeyboardAvoidingView style={ui.fill} behavior={Platform.OS==='ios'?'padding':undefined}><Header onBack={screen==='contact'?undefined:back} action={<Circle name="help-circle-outline" label="Onboarding help" onPress={()=>info('Demo onboarding',`Use ${demoContact} and the sample code 123456. Do not enter real account details.`)}/>}/><Body style={s.form}>
    <Text accessibilityRole="header" style={s.authTitle}>{config.title}</Text>
    {screen==='contact'&&<>
      <Tap label={phone?'Phone Number':'Email Address'} style={s.contact} onPress={()=>setContact(demoContact)}>
        <Text style={[s.hint,contact?{color:C.ink}:null]}>{contact||(phone?'Phone Number':'Email Address')}</Text>
      </Tap>
      <View style={s.demo}>
        <Text style={tx.small}>Unofficial demo · Sample details only</Text>
        <Tap style={s.manage} onPress={()=>{setContact(demoContact);setSignup(false);}}><Text style={s.green}>Use sample {phone?'number':'email'}</Text></Tap>
        <Tap style={s.manage} onPress={()=>{setSignup(!signup);setContact(demoContact);}}><Text style={s.green}>{signup?'Sign in instead':'Create a demo profile'}</Text></Tap>
      </View>
    </>}
    {screen==='code'&&<><Input label="Confirmation Code" keyboardType="number-pad" autoComplete="off" value={code} onChangeText={x=>setCode(x.replace(/\D/g,'').slice(0,6))}/><Tap style={s.manage} onPress={()=>setCode('123456')}><Text style={s.green}>Use demo code 123456</Text></Tap><Text style={tx.small}>No message was sent. Only the demo code works.</Text></>}
    {screen==='name'&&<><Input label="First Name" value={name.first} onChangeText={first=>setName({...name,first})}/><Input label="Last Name" value={name.last} onChangeText={last=>setName({...name,last})}/></>}
    {screen==='tag'&&<><Text style={tx.muted}>Your unique name for getting paid by anyone</Text><Input label="$Cashtag" autoCapitalize="none" value={tag} onChangeText={x=>setTag(x.replace(/[^a-zA-Z0-9]/g,'').slice(0,20))}/>{tag.length>0&&<Text style={tx.small}>cash.app/${tag}</Text>}</>}
    {screen==='zip'&&<Input label="ZIP Code" keyboardType="number-pad" value={zip} onChangeText={x=>setZip(x.replace(/\D/g,'').slice(0,5))}/>}
  </Body><View style={[s.bottom,ui.row]}>{screen==='contact'&&<Button label={phone?'Use Email':'Use Phone'} style={ui.fill} fill={C.shell} onPress={()=>{setPhone(!phone);setContact('');setCode('');}}/>}<Button label={signup&&screen==='contact'?'Sign up':'Next'} reference color={C.white} disabled={!config.valid} onPress={config.next} style={ui.fill}/></View></KeyboardAvoidingView>;
}
const s=StyleSheet.create({profileCard:{padding:22,gap:14},profileAction:{width:44,height:44,borderRadius:22,alignItems:'center',justifyContent:'center'},center:{alignItems:'center',gap:12},centerText:{textAlign:'center'},groupLabel:{marginTop:18},intro:{paddingVertical:12,gap:18},heroTitle:{fontSize:28,fontWeight:'700',letterSpacing:-.6,color:C.ink},green:{color:C.darkGreen,fontWeight:'700',fontSize:15},settingsBody:{paddingHorizontal:0,paddingTop:30,gap:30},settingsPanel:{backgroundColor:C.white,paddingHorizontal:24},securityLabel:{paddingHorizontal:24,marginTop:4,marginBottom:-17},section:{gap:14,paddingVertical:22},outline:{borderWidth:2,borderColor:C.green,borderRadius:100,paddingHorizontal:16,minHeight:44,justifyContent:'center'},manage:{minHeight:44,justifyContent:'center',alignSelf:'flex-start'},splash:{backgroundColor:C.splash},authTitle:{...tx.title,fontSize:25,lineHeight:32},form:{paddingTop:18,paddingHorizontal:33,gap:16,maxWidth:560},contact:{minHeight:52,justifyContent:'center'},hint:{fontSize:21,color:'#bfbfbf'},demo:{gap:4,marginTop:8},bottom:{width:'100%',maxWidth:560,alignSelf:'center',paddingHorizontal:24,paddingBottom:22,paddingTop:10}});
