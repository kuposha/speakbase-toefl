'use strict';
// Release preflight: bind each new audio file to the exact versioned source and synthesis log.
// This validates files and provenance, NOT whether speech actually matches the source or sounds natural.
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto'),vm=require('node:vm');
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
function waveDuration(wav){
 if(wav.length<44||wav.toString('ascii',0,4)!=='RIFF'||wav.toString('ascii',8,12)!=='WAVE'||wav.readUInt32LE(4)+8!==wav.length)throw Error('Invalid WAV container');
 let rate=0,bytesPerFrame=0,data=0;
 for(let offset=12;offset+8<=wav.length;){
  const kind=wav.toString('ascii',offset,offset+4),size=wav.readUInt32LE(offset+4),start=offset+8;
  if(start+size>wav.length)throw Error('Truncated WAV chunk');
  if(kind==='fmt '){if(size<16||wav.readUInt16LE(start)!==1||wav.readUInt16LE(start+2)!==1||wav.readUInt16LE(start+14)!==16)throw Error('Expected mono 16-bit PCM');rate=wav.readUInt32LE(start+4);bytesPerFrame=wav.readUInt16LE(start+12);}
  if(kind==='data')data=size;
  offset=start+size+(size%2);
 }
 const seconds=data/(rate*bytesPerFrame);
 if(rate<16000||bytesPerFrame!==2||!Number.isFinite(seconds)||seconds<0.6||seconds>45||data%bytesPerFrame)throw Error('Invalid WAV duration/format');
 return seconds;
}
function checkSpeakingAudio(root){
 const manifest=JSON.parse(fs.readFileSync(path.join(root,'speaking29-audio-manifest.json'),'utf8'));
 const logPath=path.join(root,'audio','exam-speaking-29','generation-log.json');
 if(!fs.existsSync(logPath))throw Error('Speaking29 audio missing: generate and review all 96 new interview recordings before deployment (see SPEAKING29-AUDIO.md).');
 const log=JSON.parse(fs.readFileSync(logPath,'utf8'));
 if(manifest.bankVersion!=='20261128-speaking29'||log.bankVersion!==manifest.bankVersion||manifest.items.length!==96||log.items?.length!==96||!log.modelSha256?.match(/^[0-9a-f]{64}$/))throw Error('Invalid Speaking29 generation log');
 const context=vm.createContext({});vm.runInContext(fs.readFileSync(path.join(root,'exam-speaking-data.js'),'utf8'),context);
 const bank=vm.runInContext('speakingInterviewPackage29',context);
 const seen=new Set();
 for(const row of manifest.items){
   const expected=`audio/exam-speaking-29/${row.form}-${row.position+1}.wav`;
   if(row.audio!==expected||!Number.isInteger(row.form)||row.form<1||row.form>24||!Number.isInteger(row.position)||row.position<7||row.position>10||seen.has(row.audio)||sha(row.source)!==row.sourceSha256)throw Error('Invalid Speaking29 manifest entry');
   const item=bank[row.form-1]?.[row.position-7];if(!item||item.source!==row.source||item.audio!==row.audio)throw Error('Speaking29 manifest differs from current bank: '+row.audio);
   seen.add(row.audio);
   const record=log.items.find(x=>x.audio===row.audio);
   const wav=fs.readFileSync(path.join(root,row.audio));
   if(!record||record.sourceSha256!==row.sourceSha256||record.audioSha256!==sha(wav)||wav.length<2048)throw Error('Missing, stale or invalid Speaking29 audio: '+row.audio);
   if(!Number.isFinite(record.seconds)||Math.abs(waveDuration(wav)-record.seconds)>0.002)throw Error('WAV duration differs from generation log: '+row.audio);
 }
 return seen.size;
}
module.exports={checkSpeakingAudio};
if(require.main===module){try{console.log('PASS '+checkSpeakingAudio(path.resolve(__dirname,'..'))+' Speaking29 WAV files match generation log; listening quality requires human review.')}catch(error){console.error(error.message);process.exitCode=1;}}
