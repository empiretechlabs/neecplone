import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { artwork, DesignArtwork } from './DesignArtwork';
import { Badge, Body, Button, C, Circle, Header, Icon, Input, Row, Tap, tx, ui } from './ui';

export type ExplorePage='discover'|'offers'|'stocks'|'stock-search'|'stock-monthly'|'stock-learn'|'stock-order';
const merchants=[['McDonald’s','10% off each order',artwork.mcdonalds],['Dollar General','10% off each order',artwork.dollarGeneral],['Uber','10% off each ride',artwork.uber],['Instacart','10% off each order',artwork.instacart]] as const;
const chartArt=[['Nike',artwork.nike],['GE',artwork.ge],['Coca-Cola',artwork.coke],['Walmart',artwork.walmart]] as const;
const exclusive=[['Cash by Cash App',artwork.cash],['American Eagle',artwork.eagle],['ThredUp',artwork.thred],['Wish',artwork.wish]] as const;
const stocks=[['Tesla','TSLA','↓ 1.70%','#b82e26'],['NVIDIA','NVDA','↓ 0.40%','#567c20'],['Amazon','AMZN','↑ 1.12%','#b56716'],['Meta','META','↓ 0.64%','#265dcb'],['Johnson & Johnson','JNJ','↓ 0.87%','#d62e24'],['Berkshire Hathaway Class A','BRK.A','0.00%','#36328b']] as const;
const etfs=[['SPDR S&P 500','SPY'],['Invesco QQQ','QQQ'],['iShares Core','IVV']] as const;
type Props={screen:ExplorePage;go:(r:ExplorePage)=>void;back:()=>void;avatar:React.ReactNode;info:(t:string,d:string)=>void;schedule:()=>void;stockName:string;pick:(name:string)=>void;};
export function Explore({screen,go,back,avatar,info,schedule,stockName,pick}:Props) {
  const [query,setQuery]=useState(''),[filter,setFilter]=useState('');
  const isWide=useWindowDimensions().width>=680;
  const q=query.trim().toLowerCase(), hits=stocks.filter(x=>x.slice(0,2).some(k=>k.toLowerCase().includes(q))).filter(x=>filter==='Gainers'?x[2].startsWith('↑'):filter==='Losers'?x[2].startsWith('↓'):true);
  const stockLogo=(x:typeof stocks[number])=>x[1]==='AMZN'
    ? <Badge label="AM" bg={x[3]} color="#fff"/>
    : <DesignArtwork region={artwork[x[1]]} width={44}/>;
  const stockRow=(x:typeof stocks[number])=><Tap key={x[1]} style={[ui.row,s.stockRow]} label={x[0]} onPress={()=>pick(x[0])}>{stockLogo(x)}<Text style={[tx.h3,ui.fill]}>{x[0]}</Text><Text style={tx.h3}>{x[2]}</Text></Tap>;
  const stockHeader=<Header title="Stocks" onBack={back} centered action={<Circle name="notifications-outline" color={C.purple} label="Stock alerts" onPress={()=>info('Stock alerts','No live prices or alerts are connected in this demo.')}/>}/>;
  if(screen==='stock-order') return <><Header onClose={back}/><Body style={{flexGrow:1,paddingHorizontal:26,gap:20}}><Text style={tx.title}>Buy $10 of {stockName}</Text><Text style={[tx.small,s.center]}>TOMORROW AT 6:30 AM</Text><View style={s.order}>{[['Funding Source','Demo Debit Card'],['Order Type','Standard'],['Approx Share Price ›','$133.23'],['Approx Shares ›','0.075'],['Symbol',stocks.find(x=>x[0]===stockName)?.[1]??'AMZN'],['Total Purchase Amount','$10.00'],['Fees','$0.00'],['Total Cost','$10.00']].map(([k,v])=><View key={k} style={ui.split}><Text style={tx.small}>{k}</Text><Text style={tx.small}>{v}</Text></View>)}</View><Text style={[tx.small,s.center]}>This is a simulated order preview. No trades, transfers, tax certifications, or financial services are provided.</Text><View style={ui.fill}/><Button label="Schedule" fill={C.orange} onPress={schedule}/></Body></>;
  if(screen==='stock-search') return <><View style={ui.top}><Circle name="chevron-back" label="Go back" onPress={back}/><View style={ui.fill}><Input label="Search Stocks and Categories" search value={query} onChangeText={setQuery}/></View></View><Body>
    <View style={[ui.row,{flexWrap:'wrap'}]}>{['Categories','Gainers','Losers'].map(key=><Tap key={key} onPress={()=>setFilter(filter===key?'':key)} selected={filter===key} style={[s.chip,filter===key&&{backgroundColor:'#f4e6ff'}]}><Text style={s.purple}>{key} ⌄</Text></Tap>)}</View>
    {filter==='Categories'&&<Row title="Banking & Finance" sub="Browse market sectors" onPress={()=>go('stock-monthly')}/>}
    <Text style={tx.h2}>Most traded stocks</Text><Text style={tx.muted}>These stocks had the highest trading volume over the last 30 days</Text>
    {!hits.length&&<Text style={tx.small}>No matching stocks.</Text>}<View style={s.grid}>{hits.map(x=><Tap key={x[1]} onPress={()=>pick(x[0])} style={[ui.card,s.ticker,{width:isWide?'31%':'47%'}]}>{stockLogo(x)}<Text style={[tx.h3,s.center]}>{x[0]}</Text><Text style={tx.muted}>{x[1]}</Text></Tap>)}</View>
    {!q&&!filter&&<><Text style={tx.h2}>Most traded ETFs</Text><Text style={tx.muted}>These asset bundles had the highest trading volume over the last 30 days</Text><View style={s.grid}>{etfs.map(([n,symbol])=><Tap key={symbol} onPress={()=>info(n,`${symbol} is sample data; trading is not connected.`)} style={[ui.card,s.ticker,{width:isWide?'31%':'47%'}]}><DesignArtwork region={artwork.etf} width={44}/><Text style={[tx.h3,s.center]}>{n}</Text><Text style={tx.muted}>{symbol}</Text></Tap>)}</View></>}
  </Body></>;
  if(screen==='stock-monthly'||screen==='stock-learn') return <>{stockHeader}<Body surface={C.shell} style={{paddingTop:16}}>
    {screen==='stock-learn'?<><View style={[ui.card,s.panel,ui.center]}><View style={s.learnArt}><DesignArtwork region={artwork.book} width={212}/></View><Text style={tx.h2}>My First Stock</Text><Text style={[tx.muted,s.center]}>We wrote a book to teach people about investing. Don’t worry. It’s mostly pictures.</Text><Button fill={C.white} color={C.purple} label="Learn More" onPress={()=>info('My First Stock','Stocks are ownership shares in companies. Prices can go down as well as up. This prototype does not provide investment advice.')}/></View><Text style={[tx.small,s.center]}>Investing involves risk, including loss of principal. This demo does not provide brokerage services.</Text></>:<><View style={[ui.card,s.panel]}><Text style={tx.h2}>Most Traded Monthly</Text><Text style={tx.muted}>These stocks were bought and sold more over the last 30 days than any other stocks available on Cash App.</Text>{stocks.slice(3).map(stockRow)}<Text style={[tx.small,s.center]}>● ● ● ○ ○</Text></View><View style={[ui.card,s.panel]}><Text style={tx.h2}>Biggest Daily Movers</Text><Text style={tx.muted}>These companies gained or lost the most value today.</Text>{stocks.slice(0,3).map(stockRow)}</View></>}
  </Body></>;
  if(screen==='stocks') return <>{stockHeader}<Body surface={C.shell}>
    <Tap label="Search Stocks and Categories" onPress={()=>go('stock-search')} style={s.searchHint}><Icon name="search-outline" color={C.muted} size={18}/><Text style={tx.small}>Search Stocks and Categories</Text></Tap>
    <View style={s.hero}><Text style={[s.stockHero,s.center]}>Start investing{ '\n' }with just $1</Text><Text style={[tx.muted,s.center]}>Buy stocks in your favorite companies to give your money a chance to grow.</Text></View>
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.horizontal}>{chartArt.map(([n,region],i)=><Tap key={n} label={n} onPress={()=>info(n,'Sample price chart. No live prices or trades.')} style={{alignSelf:'flex-start',marginTop:i%2?14:0}}><DesignArtwork region={region} width={Math.round(region[3]*1.55)} fallback="stats-chart"/></Tap>)}</ScrollView>
    <Button label="Buy stocks" fill={C.purple} color="#fff" onPress={()=>go('stock-search')}/><View style={[ui.card,s.panel]}><View style={ui.row}><DesignArtwork region={artwork.marketWatch} width={44}/><View><Text style={tx.h3}>MarketWatch</Text><Text style={tx.small}>8H AGO</Text></View></View><Text style={tx.h3}>Expectations for Nvidia’s earnings are massive. Will they even matter?</Text></View>
    <View style={s.grid}>{['Banking & Finance','Business Services'].map((x,i)=><Tap key={x} onPress={()=>go('stock-search')} style={[s.category,{backgroundColor:i?'#d39b5f':'#c05a32'}]}><DesignArtwork region={i?artwork.business:artwork.finance} width={60} style={{borderRadius:30}}/><Text style={[tx.h3,s.center,{color:'#fff'}]}>{x}</Text></Tap>)}</View>
    <View style={[ui.card,s.panel]}><Text style={tx.h2}>Most Traded Monthly</Text><Text style={tx.muted}>These stocks were bought and sold more over the last 30 days.</Text>{stocks.slice(0,3).map(stockRow)}<Button label="Biggest Daily Movers" color={C.purple} fill={C.shell} onPress={()=>go('stock-monthly')}/></View><Button label="My First Stock" color={C.purple} fill={C.white} onPress={()=>go('stock-learn')}/>
  </Body></>;
  const visible=merchants.filter(([name])=>name.toLowerCase().includes(q));
  return <><Header title="Discover" action={avatar} onBack={screen==='offers'?back:undefined}/><Body>
    <Input label="Search people or businesses" search value={query} onChangeText={setQuery}/>
    {screen==='discover'&&!q&&<View style={s.contacts}>
      <DesignArtwork region={artwork.contacts} width="100%"/>
      <View style={[StyleSheet.absoluteFill,ui.row]}>{['First','Second','Third','Fourth','Fifth'].map(name=><Tap key={name} style={ui.fill} label={`${name} demo contact`} onPress={()=>info('Demo contact','Contact details are hidden in this preview.')}><View style={{height:'100%'}}/></Tap>)}</View>
    </View>}
    {screen==='discover'&&<><View style={ui.split}><Text style={tx.h3}>{q?'Search results':'Instant discounts\nwith Cash Card'}</Text>{!q&&<Circle name="chevron-forward" label="Explore offers" onPress={()=>go('offers')}/>}</View><View style={[ui.card,{backgroundColor:C.surface}]}>{visible.map(([n,o,region])=><Tap key={n} label={`${n}: ${o}`} onPress={()=>info(n,`${o} · Sample offer, not redeemable.`)} style={s.offer}><DesignArtwork region={region} width={58} fallback="storefront-outline"/><View style={ui.fill}><Text style={tx.h3}>{n}</Text><Text style={tx.body}>{o}</Text></View></Tap>)}{!visible.length&&<Text style={[tx.small,{padding:20}]}>No matching businesses.</Text>}</View></>}
    {!q&&<>
      {screen==='discover'&&<Tap onPress={()=>info('Invite friends','Referral rewards are not available in this demo.')} style={s.referral}>
        <View style={s.inviteCopy}><Text style={s.promoEyebrow}>INVITE FRIENDS</Text><Text style={s.promoTitle}>Get $5 for every friend who signs up</Text></View>
        <DesignArtwork region={artwork.referral} width="100%"/>
      </Tap>}
      <Text style={tx.h2}>Exclusive offers with{'\n'}Cash App Pay</Text>
      <View style={s.grid}>{exclusive.map(([n,region])=><Tap key={n} label={`${n} 10 percent off`} onPress={()=>info(n,'10% off · Sample offer, not redeemable.')} style={{width:isWide?'23%':'47%',gap:8}}>
        <DesignArtwork region={region} width="100%" style={{borderRadius:16}}/>
        <Text style={tx.h3}>{n}</Text><View style={{flexDirection:'row',alignItems:'center',gap:4}}><DesignArtwork region={artwork.discount} width={15}/><Text style={tx.small}>10% off</Text></View>
      </Tap>)}</View>
      <Tap onPress={()=>info('Gift cards','Gift card purchases are not connected in this demo.')} style={[s.promo,{backgroundColor:'#5812dc'}]}><Text style={s.promoEyebrow}>GIFT CARDS</Text><Text style={s.promoTitle}>Send a digital gift card, spark real joy</Text></Tap>
    </>}
  </Body></>;
}
const s=StyleSheet.create({center:{textAlign:'center'},grid:{flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',gap:12},horizontal:{gap:14},contacts:{marginHorizontal:-20,maxWidth:540},referral:{borderRadius:19,overflow:'hidden',backgroundColor:'#0100f4',maxWidth:510,width:'100%',alignSelf:'center'},inviteCopy:{padding:17,gap:8},promo:{padding:20,borderRadius:19,gap:12,minHeight:145},promoEyebrow:{color:'#fff',fontSize:15},promoTitle:{color:'#fff',fontWeight:'700',fontSize:27,maxWidth:340},offer:{minHeight:79,padding:13,flexDirection:'row',alignItems:'center',gap:13,borderBottomWidth:1,borderColor:C.line},purple:{fontSize:15,fontWeight:'700',color:C.purple},chip:{borderRadius:23,borderWidth:1,borderColor:C.line,paddingHorizontal:12,minHeight:44,justifyContent:'center'},order:{gap:10,marginVertical:22},stockRow:{minHeight:56},ticker:{minHeight:130,alignItems:'center',justifyContent:'center',gap:8,padding:10,borderWidth:1,borderColor:C.line},panel:{padding:20,gap:14},learnArt:{minHeight:150,justifyContent:'center',alignItems:'center'},hero:{paddingVertical:25,gap:14},stockHero:{fontWeight:'800',fontSize:39,letterSpacing:-1.45,color:C.ink},category:{flex:1,minHeight:112,borderRadius:18,alignItems:'center',justifyContent:'center',padding:12,gap:10},searchHint:{minHeight:44,backgroundColor:C.shell,borderRadius:24,paddingHorizontal:16,flexDirection:'row',gap:10,alignItems:'center'} });
