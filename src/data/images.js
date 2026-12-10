// CENTRAL IMAGE CONFIG. Drop files into src/assets/images/<folder>/ using these names (jpg/png/webp/avif).
// Missing files show an elegant placeholder automatically — no code edits needed. To rename, edit the path here.
const files=import.meta.glob('/src/assets/images/**/*.{jpg,jpeg,png,webp,avif}',{eager:true,query:'?url',import:'default'})
export const img=p=>p?Object.entries(files).find(([k])=>k.endsWith('/images/'+p))?.[1]:undefined
export const IMG={hero:'hero/hero.png',editorial:'collections/editorial.jpg',editorial2:'collections/editorial-2.jpg',
 womenswear:'womenswear/category.jpg',jewelry:'jewelry/category.jpg',accessories:'accessories/category.jpg',
 runway:'campaigns/runway.jpg',runway2:'campaigns/runway-2.jpg',spotlight:'jewelry/spotlight.jpg',campaign:'campaigns/campaign.jpg',
 story:'brand/story.jpg',story2:'brand/story-2.jpg',menu:'collections/menu.jpg'}
// Product images: products/<product-id>-1.jpg, -2.jpg, -3.jpg (e.g. products/silk-slip-dress-1.jpg)
