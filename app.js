(() => {
  const $ = (id) => document.getElementById(id);
  const canvas = $('reelCanvas');
  const ctx = canvas.getContext('2d');
  const state = { scenes: [], sticker: null, stickerUrl: null, audioUrl: null, audioFile: null, playing: false, raf: 0, startedAt: 0, recorder: null, chunks: [], blobUrl: null, duration: 5, lastSpokenScene: -1, voiceEnabled: true, exportTimer: 0 };
  const W = canvas.width, H = canvas.height;

  function parseScenes() {
    const raw = $('scriptInput').value.trim();
    state.scenes = raw ? raw.split(/\n\s*\n/).map(s => s.trim()).filter(Boolean) : [];
    $('sceneCount').textContent = state.scenes.length + (state.scenes.length === 1 ? ' scene detected' : ' scenes detected');
    renderSceneList();
    $('generateButton').disabled = !state.scenes.length || !state.sticker;
    return state.scenes;
  }
  function chooseMode(scene) {
    const setting = $('styleSelect').value;
    if (setting !== 'auto') return setting;
    return /cinematic|story|dream|night|sunset|window|kitchen|city|journey|memory|home|forest|beach|room|outside/i.test(scene) ? 'cinematic' : 'sticker';
  }
  function renderSceneList() {
    const list = $('sceneList');
    if (!state.scenes.length) { list.innerHTML = '<div class="empty-scenes">Your scenes will appear here after you add a script.</div>'; return; }
    list.innerHTML = state.scenes.map((scene,i) => '<div class="scene-row"><span class="scene-number">'+(i+1)+'</span><span class="scene-copy">'+escapeHtml(scene).slice(0,115)+'</span><span class="scene-mode">'+chooseMode(scene)+'</span></div>').join('');
  }
  function escapeHtml(s) { return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  function roundedRect(x,y,w,h,r) { ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fill(); }
  function wrapText(text,maxWidth) {
    const words = text.replace(/\s+/g,' ').split(' '), lines=[]; let line='';
    for (const word of words) { const test=line ? line+' '+word : word; if(ctx.measureText(test).width>maxWidth && line){lines.push(line);line=word;}else line=test; }
    if(line) lines.push(line); return lines.slice(0,4);
  }
  function drawBackground(mode, sceneIndex, t) {
    const palettes = mode === 'cinematic'
      ? [['#34221f','#bd7950','#171521'],['#152b3b','#6d91a2','#121923'],['#382b48','#b27d67','#191522'],['#182f2c','#789b78','#141a1b']]
      : [['#30233d','#7b5d80','#171621'],['#26354b','#687c9c','#171923'],['#4a302b','#a56c50','#211a20'],['#253c36','#769078','#171e20']];
    const p=palettes[sceneIndex%palettes.length];
    const g=ctx.createLinearGradient(0,0,W,H);g.addColorStop(0,p[0]);g.addColorStop(.53,p[1]);g.addColorStop(1,p[2]);ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(mode==='cinematic'){
      ctx.fillStyle='#f7d6a0';ctx.globalAlpha=.13;ctx.beginPath();ctx.arc(W*.78,H*.24,155,0,Math.PI*2);ctx.fill();ctx.globalAlpha=1;
      for(let i=0;i<7;i++){ctx.fillStyle='rgba(255,225,190,.055)';ctx.fillRect(i*100-40,0,18,H);}
    } else {
      ctx.fillStyle='rgba(255,255,255,.08)';ctx.beginPath();ctx.arc(W*.18,H*.2,110,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='rgba(15,12,23,.16)';ctx.fillRect(0,H*.78,W,H*.22);
    }
    const vignette=ctx.createRadialGradient(W/2,H/2,220,W/2,H/2,760);vignette.addColorStop(0,'transparent');vignette.addColorStop(1,'rgba(0,0,0,.48)');ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
  }
  function drawSticker(t, mode, sceneIndex) {
    if(!state.sticker) return;
    const img=state.sticker, maxW=mode==='cinematic'?W*.78:W*.72, maxH=H*.48;
    const scale=Math.min(maxW/img.width,maxH/img.height);
    const iw=img.width*scale, ih=img.height*scale;
    const bob=Math.sin(t*3.2+sceneIndex)*25 + Math.abs(Math.sin(t*1.6))*9;
    const sway=Math.sin(t*1.7+sceneIndex*.7)*.075;
    const pulse=1+Math.sin(t*2.1)*.025;
    const x=W/2, y=H*.58+bob;
    ctx.save();ctx.translate(x,y);ctx.rotate(sway);ctx.scale(pulse,pulse);
    ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=28;ctx.shadowOffsetY=15;
    ctx.drawImage(img,-iw/2,-ih/2,iw,ih);ctx.restore();
    ctx.fillStyle='rgba(0,0,0,.2)';ctx.beginPath();ctx.ellipse(x,H*.84,iw*.3,18,0,0,Math.PI*2);ctx.fill();
  }
  function drawCaption(scene, mode) {
    if($('captionSelect').value==='off') return;
    const lines=wrapText(scene, W-92);
    ctx.font='700 33px Arial';ctx.textAlign='center';ctx.textBaseline='middle';
    const lineH=43, boxH=lines.length*lineH+48, y=H*.13;
    ctx.fillStyle='rgba(8,8,15,.58)';roundedRect(32,y,W-64,boxH,20);
    ctx.fillStyle='#fff';ctx.shadowColor='rgba(0,0,0,.45)';ctx.shadowBlur=8;
    lines.forEach((line,i)=>ctx.fillText(line,W/2,y+24+lineH*(i+.5),W-100));
    ctx.shadowBlur=0;
    ctx.fillStyle=mode==='cinematic'?'#f4d7b4':'#d8c9ff';ctx.font='700 16px Arial';ctx.fillText('TIMMY',W/2,H*.93);
  }
  function drawFrame(sceneIndex, localTime) {
    const scene=state.scenes[sceneIndex]||'Your story starts here';
    const mode=chooseMode(scene);
    drawBackground(mode,sceneIndex,localTime);drawSticker(localTime,mode,sceneIndex);drawCaption(scene,mode);
    ctx.fillStyle='rgba(255,255,255,.55)';ctx.font='16px Arial';ctx.textAlign='right';ctx.fillText((sceneIndex+1)+' / '+state.scenes.length,W-24,H-22);
  }
  function drawPlaceholder() { drawBackground('sticker',0,0);ctx.fillStyle='#fff';ctx.textAlign='center';ctx.font='bold 30px Arial';ctx.fillText('YOUR REEL',W/2,H*.45);ctx.font='20px Arial';ctx.fillStyle='#d4c6ff';ctx.fillText('Add a script and Timmy sticker',W/2,H*.5); }
  function narrationText(scene) {
    const quoted = [...scene.matchAll(/[“"]([^”"]+)[”"]/g)].map(m => m[1].trim()).filter(Boolean);
    return (quoted.length ? quoted.join('. ') : scene.replace(/^(scene\s*\d+\s*:?)/i,'').trim()).slice(0,1800);
  }
  function speakScene(index) {
    if (!state.voiceEnabled || !('speechSynthesis' in window)) return;
    const text = narrationText(state.scenes[index] || '');
    if (!text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.96; utterance.pitch = 1; utterance.volume = 1;
    const voices = window.speechSynthesis.getVoices();
    const preferred = voices.find(v => /^en-IN/i.test(v.lang)) || voices.find(v => /^en/i.test(v.lang));
    if (preferred) utterance.voice = preferred;
    utterance.onerror = () => setStatus('Your device could not play its built-in voice. Check Android text-to-speech settings.');
    window.speechSynthesis.speak(utterance);
    state.lastSpokenScene = index;
  }
  function stopPreview() { state.playing=false;cancelAnimationFrame(state.raf);if('speechSynthesis' in window)window.speechSynthesis.cancel();state.lastSpokenScene=-1;$('playButton').disabled=!state.scenes.length;$('stopButton').disabled=true; }
  function animatePreview() {
    if(!state.playing)return;
    const elapsed=(performance.now()-state.startedAt)/1000, total=state.scenes.length*state.duration;
    if(elapsed>=total){stopPreview();return;}
    const index=Math.floor(elapsed/state.duration), local=elapsed%state.duration;
    if(index!==state.lastSpokenScene)speakScene(index);
    drawFrame(index,local);state.raf=requestAnimationFrame(animatePreview);
  }
  function playPreview() {
    if(!state.scenes.length||!state.sticker)return;
    stopPreview();state.playing=true;state.startedAt=performance.now();$('playButton').disabled=true;$('stopButton').disabled=false;$('previewEmpty').classList.add('hidden');drawFrame(0,0);speakScene(0);animatePreview();
  }
  function loadSticker(file) {
    if(!file)return;
    if(!/^image\/(png|jpeg|webp)$/.test(file.type)){setStatus('Please choose a PNG, JPG or WebP image.');return;}
    if(state.stickerUrl)URL.revokeObjectURL(state.stickerUrl);
    state.stickerUrl=URL.createObjectURL(file);const img=new Image();
    img.onload=()=>{state.sticker=img;$('stickerThumb').src=state.stickerUrl;$('fileName').textContent=file.name;$('filePreview').classList.remove('hidden');$('uploadBox').classList.add('hidden');parseScenes();drawPlaceholder();$('previewEmpty').classList.add('hidden');setStatus('Sticker ready. Add your script to continue.');};
    img.onerror=()=>setStatus('Could not read that image. Try another file.');img.src=state.stickerUrl;
  }
  function removeSticker() {
    if(state.stickerUrl)URL.revokeObjectURL(state.stickerUrl);
    state.sticker=null;state.stickerUrl=null;$('stickerInput').value='';$('filePreview').classList.add('hidden');$('uploadBox').classList.remove('hidden');$('previewEmpty').classList.remove('hidden');$('generateButton').disabled=true;drawPlaceholder();
  }
  function setStatus(s){$('status').textContent=s;}
  function supportedMime() {
    const types=['video/mp4;codecs=h264,aac','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'];
    return types.find(t=>window.MediaRecorder&&MediaRecorder.isTypeSupported(t))||'';
  }
  async function exportVideo() {
    if(!state.scenes.length||!state.sticker)return;
    if(!canvas.captureStream||!window.MediaRecorder){setStatus('This browser cannot export video. Open this app in the latest Chrome browser.');return;}
    if(!window.isSecureContext){setStatus('Export requires HTTPS. Open the GitHub Pages link directly.');return;}
    stopPreview();$('generateButton').disabled=true;$('downloadButton').disabled=true;setStatus('Preparing your reel…');
    const stream=canvas.captureStream(30);let audioCtx=null,audioEl=null,audioUrl=null;
    try {
      if(state.audioFile){
        audioUrl=URL.createObjectURL(state.audioFile);audioEl=new Audio(audioUrl);audioEl.loop=true;audioCtx=new (window.AudioContext||window.webkitAudioContext)();
        const source=audioCtx.createMediaElementSource(audioEl),dest=audioCtx.createMediaStreamDestination();source.connect(dest);source.connect(audioCtx.destination);dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));await audioCtx.resume();
      }
      const mime=supportedMime();state.chunks=[];
      state.recorder=new MediaRecorder(stream,mime?{mimeType:mime}:undefined);
      state.recorder.ondataavailable=e=>{if(e.data.size)state.chunks.push(e.data);};
      state.recorder.onerror=(e)=>{clearTimeout(state.exportTimer);$('generateButton').disabled=false;setStatus('Export failed: '+(e.error&&e.error.message?e.error.message:'browser recording error')+'. Try Chrome and keep this tab open.');};
      state.recorder.onstop=()=>{clearTimeout(state.exportTimer);
        const type=state.recorder.mimeType||'video/webm';const blob=new Blob(state.chunks,{type});if(!blob.size){$('generateButton').disabled=false;setStatus('Export produced an empty video. Please try Chrome again.');return;}if(state.blobUrl)URL.revokeObjectURL(state.blobUrl);state.blobUrl=URL.createObjectURL(blob);
        const ext=type.includes('mp4')?'mp4':'webm';const save=$('saveVideoLink');save.href=state.blobUrl;save.download='dp-reel-maker-'+Date.now()+'.'+ext;save.classList.remove('hidden');
        $('downloadButton').disabled=false;$('generateButton').disabled=false;setStatus('Video is ready. Tap the purple Save video button below to download it ('+ext.toUpperCase()+').');
        stream.getTracks().forEach(t=>t.stop());if(audioCtx)audioCtx.close();if(audioUrl)URL.revokeObjectURL(audioUrl);
      };
      state.recorder.start(250);if(audioEl){await audioEl.play();}state.exportTimer=setTimeout(()=>{if(state.recorder&&state.recorder.state==='recording')state.recorder.stop();},Math.max(30000,(state.scenes.length*state.duration+15)*1000));
      const start=performance.now(),total=state.scenes.length*state.duration;
      function recordFrame(now){
        const elapsed=(now-start)/1000;
        if(elapsed>=total){drawFrame(state.scenes.length-1,state.duration);state.recorder.stop();if(audioEl)audioEl.pause();return;}
        drawFrame(Math.floor(elapsed/state.duration),elapsed%state.duration);requestAnimationFrame(recordFrame);
      }
      requestAnimationFrame(recordFrame);setStatus('Recording scenes… keep this tab open until export finishes.');
    } catch(err) {
      clearTimeout(state.exportTimer);stream.getTracks().forEach(t=>t.stop());if(audioCtx)audioCtx.close();if(audioUrl)URL.revokeObjectURL(audioUrl);
      $('generateButton').disabled=false;setStatus('Could not export: '+err.message);
    }
  }
  $('scriptInput').addEventListener('input',parseScenes);
  $('voiceToggle').addEventListener('change',e=>{state.voiceEnabled=e.target.checked;if(!state.voiceEnabled&&'speechSynthesis' in window)window.speechSynthesis.cancel();setStatus(state.voiceEnabled?'Built-in voice-over enabled for preview.':'Voice-over turned off.');});
  $('styleSelect').addEventListener('change',()=>{renderSceneList();});
  $('durationSelect').addEventListener('change',e=>{state.duration=Number(e.target.value);});
  $('stickerInput').addEventListener('change',e=>loadSticker(e.target.files[0]));
  $('removeSticker').addEventListener('click',removeSticker);
  $('audioInput').addEventListener('change',e=>{state.audioFile=e.target.files[0]||null;setStatus(state.audioFile?'Background audio added.':'Background audio removed.');});
  $('sampleScript').addEventListener('click',()=>{$('scriptInput').value='Timmy tiptoes into a cozy room, looking around with curious eyes.\n“EVERY DAY IS A NEW ADVENTURE!”\n\nTimmy spots a little ball and gives it a playful paw tap.\n“START SMALL. STAY CURIOUS.”\n\nTimmy sits proudly, tail swishing, with a happy smile.\n“MAKE TODAY COUNT!”';parseScenes();});
  $('generateButton').addEventListener('click',()=>{parseScenes();if(!state.scenes.length||!state.sticker){setStatus('Add your script and Timmy sticker first.');return;}playPreview();$('downloadButton').disabled=false;setStatus('Preview generated. Review it, then export your video.');});
  $('playButton').addEventListener('click',playPreview);
  $('stopButton').addEventListener('click',()=>{stopPreview();drawFrame(0,0);});
  $('downloadButton').addEventListener('click',exportVideo);
  if(!('speechSynthesis' in window)){$('voiceToggle').disabled=true;$('voiceHelp').textContent='Built-in speech is not available in this browser.';}
  window.addEventListener('beforeunload',()=>{if('speechSynthesis' in window)window.speechSynthesis.cancel();if(state.stickerUrl)URL.revokeObjectURL(state.stickerUrl);if(state.blobUrl)URL.revokeObjectURL(state.blobUrl);});
  drawPlaceholder();parseScenes();
})();