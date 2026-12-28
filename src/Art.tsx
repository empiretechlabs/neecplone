import { artwork, DesignArtwork } from './DesignArtwork';

export type ArtKind = 'Savings'|'Buy bitcoin'|'Invest in stocks'|'Free tax filing';
const regions = {
  Savings: artwork.savings,
  'Buy bitcoin': artwork.bitcoin,
  'Invest in stocks': artwork.invest,
  'Free tax filing': artwork.tax,
} as const;

export function Art({kind}:{kind:ArtKind}) {
  return <DesignArtwork region={regions[kind]} width={kind==='Savings'?62:'100%'} style={{maxWidth:194}}/>;
}
