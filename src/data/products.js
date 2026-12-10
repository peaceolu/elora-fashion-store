// [id, name, category, type, price(USD), colors, blurb]
const P=[
['silk-slip-dress','Silk Slip Dress','clothing','Dresses',890,['Ivory','Black'],'A bias-cut silk satin dress that skims the body and moves like water.'],
['tailored-wool-blazer','Tailored Wool Blazer','clothing','Outerwear',1250,['Black','Camel'],'Sharp shoulders, softened by a fluid Italian wool crepe.'],
['pleated-satin-skirt','Pleated Satin Skirt','clothing','Skirts',620,['Champagne','Black'],'Knife pleats in a liquid satin that catch the light with every step.'],
['cashmere-wrap-coat','Cashmere Wrap Coat','clothing','Outerwear',2100,['Camel','Ivory'],'A generous double-faced cashmere wrap, finished by hand.'],
['wide-leg-trousers','Wide-Leg Trousers','clothing','Trousers',540,['Black','Ivory'],'High-waisted, endlessly long, impeccably draped.'],
['silk-column-gown','Silk Column Gown','clothing','Dresses',1680,['Black','Blush'],'An evening column in heavy silk with a sculpted open back.'],
['ribbed-knit-top','Ribbed Knit Top','clothing','Tops',320,['Ivory','Sage'],'Fine-gauge merino with a second-skin fit and a gentle polo neck.'],
['linen-shirt-dress','Linen Shirt Dress','clothing','Dresses',480,['Ivory','Navy'],'Washed European linen with a relaxed, architectural collar.'],
['sculpted-gold-necklace','Sculpted Gold Necklace','jewelry','Necklaces',760,['Gold','Silver'],'A fluid, hand-polished collar in 18k gold vermeil.'],
['pearl-drop-earrings','Pearl Drop Earrings','jewelry','Earrings',420,['Gold','Silver'],'Freshwater pearls suspended from a delicate sculpted hook.'],
['twisted-gold-bracelet','Twisted Gold Bracelet','jewelry','Bracelets',380,['Gold','Silver'],'A rope-twist cuff that sits close and catches every glimmer.'],
['signet-ring','Signet Ring','jewelry','Rings',340,['Gold','Silver'],'A softly domed signet, engraved to order, worn on any finger.'],
['crystal-hoop-earrings','Crystal Hoop Earrings','jewelry','Earrings',460,['Gold','Silver'],'Slim hoops set with pavé crystals for quiet brilliance.'],
['leather-top-handle-bag','Leather Top-Handle Bag','accessories','Bags',1450,['Black','Camel'],'Structured calfskin with a suede lining and gold hardware.'],
['silk-twill-scarf','Silk Twill Scarf','accessories','Scarves',260,['Ivory','Blush'],'Hand-rolled edges and an artist-drawn print in pure silk twill.']
]
export const SWATCH={Ivory:'#F3EEE3',Black:'#171717',Champagne:'#D9C7A0',Camel:'#B58A5B',Navy:'#1F2A44',Gold:'#B49A70',Silver:'#C9C9C9',Sage:'#A9B3A1',Blush:'#E3C7C0'}
export const products=P.map(([id,name,cat,type,price,colors,blurb],i)=>({id,name,cat,type,price,colors,blurb,isNew:i%2===0||i>7&&i<10,
 sizes:cat==='clothing'?['XS','S','M','L','XL']:[],images:[1,2,3].map(n=>`products/${id}-${n}.jpg`)}))
export const byId=Object.fromEntries(products.map(p=>[p.id,p]))
export const money=n=>new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)
