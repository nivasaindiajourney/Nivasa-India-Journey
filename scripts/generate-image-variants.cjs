/**
 * Generates the small WebP copies the site loads for cards and thumbnails:
 *   public/images/w800/<name>.webp (800 px wide) and public/images/w120/<name>.webp (120 px wide)
 * Run it after adding or replacing a JPG in public/images (otherwise pages fall back to the full JPG):
 *   npm i -D sharp   (once)
 *   node scripts/generate-image-variants.cjs public/images
 */
const sharp=require('sharp'),fs=require('fs'),path=require('path');
const root=process.argv[2];let n=0,bytes={w800:0,w120:0};
(async()=>{for(const d of ['','rajasthan']){for(const f of fs.readdirSync(path.join(root,d))){if(!/\.jpe?g$/i.test(f))continue;
 for(const [dir,w,q] of [['w800',800,72],['w120',120,70]]){const outDir=path.join(root,dir,d);fs.mkdirSync(outDir,{recursive:true});
  const out=path.join(outDir,f.replace(/\.jpe?g$/i,'.webp'));const b=await sharp(path.join(root,d,f)).resize({width:w,withoutEnlargement:true}).webp({quality:q,effort:6}).toBuffer();fs.writeFileSync(out,b);bytes[dir]+=b.length;}
 n++;}}console.log(n,bytes);})();
