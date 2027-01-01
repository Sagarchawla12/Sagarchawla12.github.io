(() => {
  const deck = document.querySelector("#flight-deck");
  const windscreen = document.querySelector("#windscreen");
  const play = document.querySelector("#flight-play");
  const scrubber = document.querySelector("#scrubber");
  const clock = document.querySelector("#clock");
  const altitude = document.querySelector("#alt");
  const speed = document.querySelector("#speed");
  const heading = document.querySelector("#flight-title");
  const waypoint = document.querySelector("#waypoint");
  const jumps = [...document.querySelectorAll("[data-jump]")];
  const profile = document.querySelector("#route-graph");
  const duration = Number(scrubber.max);
  const route = [
    { start: 0, label: "Selected work", url: "#work" },
    { start: 7, label: "Wind tunnel", url: "#wind-tunnel" },
    { start: 15, label: "Research", url: "#research" },
    { start: 24, label: "Experience", url: "#experience" },
    { start: 33, label: "Contact", url: "#contact" }
  ];
  const clamp = n => Math.min(1, Math.max(0, n));
  const ease = n => clamp(n) ** 2 * (3 - 2 * clamp(n));
  const ramp = (start, end, t) => ease((t - start) / (end - start));

  // The small aircraft follows the same profile as the cockpit sequence.
  function profileHeight(x) {
    return ramp(.08, .40, x) - ramp(.60, .92, x);
  }

  let previewFrame, previewVisible = false, previewTime = 0, lastPreview;
  function drawProfile(now) {
    const surface = fitCanvas(profile);
    if (!surface) return;
    const { context: c, width, height } = surface;
    const y = x => height - 13 - profileHeight(x) * (height - 27);
    const path = Array.from({ length: 101 }, (_, i) => [width * i / 100, y(i / 100)]);
    stroke(c, path, "#8eb5ce80", 1.4);
    const progress = motion.matches ? .5 : (.35 + previewTime / 15500) % 1;
    c.save();
    c.beginPath();
    c.rect(0, 0, width * progress, height);
    c.clip();
    stroke(c, path, "#92eaff", 1.7);
    c.restore();
    for (let i = 0; i < route.length; i++) {
      const x = (i + .5) / route.length;
      circle(c, x * width, y(x), 4.6, "#041426");
      circle(c, x * width, y(x), 2.7, x < progress ? "#a2efff" : "#a0b6c8");
    }
    c.translate(width * progress, y(progress));
    c.rotate(Math.atan2(y(progress + .01) - y(progress - .01), width * .02));
    c.fillStyle = "#ffc188";
    c.beginPath();
    const airplane = [[13,0],[9,-2],[4,-2],[-4,-11],[-6,-11],[-3,-2],[-9,-2],[-12,-5],[-13,-5],[-12,0],[-13,5],[-12,5],[-9,2],[-3,2],[-6,11],[-4,11],[4,2],[9,2]];
    for (const [x, z] of airplane) c.lineTo(x, z);
    c.closePath();
    c.fill();
    if (previewVisible && !motion.matches && !deck.open && !document.hidden &&
        !document.body.hasAttribute("data-colour-paused")) {
      if (lastPreview) previewTime += Math.min(now - lastPreview, 100);
      lastPreview = now;
      previewFrame = requestAnimationFrame(drawProfile);
    }
  }
  function refreshPreview() {
    cancelAnimationFrame(previewFrame);
    lastPreview = undefined;
    previewFrame = requestAnimationFrame(drawProfile);
  }
  new IntersectionObserver(([entry]) => {
    previewVisible = entry.isIntersecting;
    refreshPreview();
  }).observe(profile);
  new ResizeObserver(refreshPreview).observe(profile);
  colourButton.addEventListener("click", refreshPreview);
  motion.addEventListener("change", refreshPreview);

  // Perspective projection uses a compressed 40-second flight timeline.
  // Each terrain strip samples a different depth below the aircraft.
  let terrain, clouds, sky, skyWidth, skyHeight;
  let seed = 530;
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function surface(width, height) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    return canvas.getContext("2d");
  }

  function createTerrain() {
    const ground = surface(1024, 1024);
    ground.fillStyle = "#102638";
    ground.fillRect(0, 0, 1024, 1024);
    for (let i = 0; i < 2700; i++) {
      ground.fillStyle = random() > .5 ? "#0b172c66" : "#3853642a";
      ground.fillRect(random()*1024, random()*1024, random()*75, random()*38);
    }
    // A network of roads and blocks seen beneath the flight path.
    for (let city = 0; city < 15; city++) {
      ground.save();
      ground.translate(random()*1024, random()*1024);
      ground.rotate(random()*2);
      for (let i = -6; i <= 6; i++) {
        for (let j = -24; j < 24; j++) {
          if (random() < .38) continue;
          ground.fillStyle = random() < .2 ? "#eeb97e" : "#8d7161";
          ground.fillRect(j*4, i*12, 1.4, 1.4);
          ground.fillRect(i*12, j*4, 1.3, 1.3);
        }
      }
      ground.restore();
    }
    return ground.canvas;
  }

  function createClouds() {
    const layer = surface(1024, 1024);
    // Tileable multiscale noise gives the cloud deck large banks and wispy edges.
    for (let size = 8; size <= 256; size *= 2) {
      const noise = surface(size + 1, size + 1);
      const values = Array.from({length: size * size}, () => Math.floor(random() * 256));
      for (let y = 0; y <= size; y++) {
        for (let x = 0; x <= size; x++) {
          const value = values[(y % size) * size + x % size];
          noise.fillStyle = 'rgb(' + value + ',' + value + ',' + value + ')';
          noise.fillRect(x,y,1,1);
        }
      }
      layer.globalAlpha = size === 8 ? 1 : .42 * (8 / size) ** .33;
      layer.drawImage(noise.canvas, .5, .5, size, size, 0, 0, 1024, 1024);
    }
    const texture = layer.getImageData(0,0,1024,1024);
    const rgba = texture.data;
    for (let i = 0; i < rgba.length; i += 4) {
      const value = rgba[i];
      const light = clamp((value - 65) / 140);
      rgba[i] = 36 + light * 203;
      rgba[i+1] = 67 + light * 165;
      rgba[i+2] = 99 + light * 125;
      rgba[i+3] = 255 * ramp(74,143,value);
    }
    layer.putImageData(texture,0,0);
    return layer.canvas;
  }

  function glow(c, x, y, r, color) {
    const fade = c.createRadialGradient(x,y,0,x,y,r);
    fade.addColorStop(0,color);
    fade.addColorStop(1,"transparent");
    c.fillStyle = fade;
    c.fillRect(x-r,y-r,r*2,r*2);
  }

  function makeSky(width, height) {
    skyWidth = width;
    skyHeight = height;
    const c = surface(Math.ceil(width*1.6),Math.ceil(height*1.4));
    const horizon = c.canvas.height*.9;
    const sunX = c.canvas.width*.65;
    const sunY = horizon - height*.072;
    const gradient = c.createLinearGradient(0,horizon-height*.78,0,horizon);
    for (const [offset,color] of [[0,"#020a1c"],[.45,"#103763"],[.73,"#467eaa"],[.88,"#e5a696"],[.95,"#ffca92"],[1,"#ba8381"]]) {
      gradient.addColorStop(offset,color);
    }
    c.fillStyle = gradient;
    c.fillRect(0,0,c.canvas.width,c.canvas.height);
    for (let i = 0; i < 760; i++) {
      circle(c,random()*c.canvas.width,horizon-random()*height*.76-height*.22,random()*.85,"#fff9");
    }
    c.globalCompositeOperation = "screen";
    glow(c, sunX, sunY, height*.46, "#ffa54eca");
    glow(c, sunX, sunY, height*.11, "#ffcf7f");
    circle(c, sunX, sunY, height*.021, "#fffce0");
    c.globalCompositeOperation = "source-over";
    for (let i = 0; i < 450; i++) {
      c.fillStyle = i%3 ? "#30466a1c" : "#ffeac417";
      c.beginPath();
      c.ellipse(random()*c.canvas.width,horizon-random()**2*height*.25,random()*width*.13,random()*height*.004,0,0,Math.PI*2);
      c.fill();
    }
    for (let k=0; k<4; k++) {
      c.fillStyle = ["#897690","#615c7a","#364a67","#223953"][k];
      c.beginPath();
      for (let x=0; x<c.canvas.width+5; x+=4) {
        const ridge = .52 + .17*Math.sin(x*.017+k*2) + .09*Math.sin(x*.041) + .1*random();
        c.lineTo(x,horizon - height * (.108-k*.025) * ridge);
      }
      c.lineTo(c.canvas.width,horizon+1);
      c.lineTo(0,horizon+1);
      c.fill();
    }
    sky = c.canvas;
  }

  // Project banks of sunlit clouds at different depths along the cruise leg.
  const banks = [];
  function createCloudBank() {
    const c = surface(512,192);
    for (let i = 0; i < 190; i++) {
      const x = 45 + random()*422;
      const fullness = Math.sin(Math.PI*x/512);
      const top = 117 - fullness*(28 + 41*random());
      const y = top + random()*(143-top);
      const r = 12 + 34*random();
      const color = c.createRadialGradient(x+r*.25,y-r*.45,0,x,y,r);
      color.addColorStop(0,y < 90 ? "#ffdfcbea" : "#adbed3b3");
      color.addColorStop(.55,y < 90 ? "#c8c9d9c9" : "#647f9f91");
      color.addColorStop(1,"#829cb400");
      c.fillStyle = color;
      c.fillRect(x-r,y-r,r*2,r*2);
    }
    return c.canvas;
  }

  function flyAboveClouds(c,w,h,time,heightFactor) {
    const visibility = ramp(.25,.75,heightFactor);
    if (!visibility) return;
    if (!banks.length) {
      for (let i=0; i<5; i++) banks.push(createCloudBank());
    }
    const unit = Math.max(h*.85,w);
    c.save();
    for (let row=10; row>=0; row--) {
      const distance = row + 1 - (time*.65 % 1);
      const worldRow = row + Math.floor(time*.65);
      const width = unit * 1.7 / distance;
      const y = h*1.04/distance;
      if (y > h*1.3) continue;
      for (let side=-2; side<=2; side++) {
        const index = worldRow*5 + side;
        const drift = Math.sin(index*8.16)*.28;
        const x = (side*.73+drift)*width + w*.06*Math.cos(time*.37);
        if (Math.abs(x)>w*.7+width*.5) continue;
        c.globalAlpha = visibility * ramp(11,5,distance) * .91;
        const bank = banks[(worldRow+side+5)%banks.length];
        c.drawImage(bank,x-width*.5,y-width*.24,width,width*.34);
      }
    }
    c.restore();
  }

  function drawLayer(c, texture, width, height, eye, distance, tile, opacity) {
    if (opacity <= 0) return;
    const focal = Math.min(width * .86, height * 1.1);
    const span = width * .5 + height * .24;
    c.save();
    const pattern = c.createPattern(texture, "repeat-x");
    c.fillStyle = pattern;
    // Map a single row of texture to the projected width at each distance.
    for (let row = 1; row < height*.84; row += 3) {
      const depth = focal * eye / row;
      const scale = tile * focal / (1024 * depth);
      const sourceRow = (distance + depth) / tile * 1024;
      const texel = (1024 - (sourceRow % 1024)) % 1024;
      c.globalAlpha = opacity * Math.min(1, row / (height*.14));
      c.save();
      c.translate(0,row);
      c.scale(scale, 3.25);
      c.translate(-512,-texel);
      c.fillRect(512-span/scale, texel, 2*span/scale, 1);
      c.restore();
    }
    c.restore();
  }

  function runway(c, width, height, eye, offset) {
    const focal = Math.min(width*.86, height*1.1);
    const near = Math.max(1, offset);
    const far = offset + 3100;
    const point = (x,z) => [x*focal/z,eye*focal/z];
    function paint(left, right, start, end, color) {
      if (end <= near) return;
      start = Math.max(near,start);
      c.beginPath();
      for (const [x,y] of [point(left,start),point(left,end),point(right,end),point(right,start)]) c.lineTo(x,y);
      c.closePath();
      c.fillStyle = color;
      c.fill();
    }
    paint(-26,26,near,far,"#354354");
    paint(-23,23,near,far,"#202c3e");
    paint(-5,5,near,far,"#1a2536");
    for (const side of [-1,1]) {
      paint(22*side,22.35*side,near,far,"#c7d5e3");
      for (let i=1;i<=6;i++) paint(side*i*3,side*(i*3+1.6),offset+12,offset+50,"#e4eafa");
      for (const z of [160,300,470,620]) paint(side*10,side*14,offset+z,offset+z+35,"#e4eafa");
    }
    for (let i=0;i<3100;i+=30) {
      const z = offset+i;
      if (z<near) continue;
      if (i%60===0) paint(-.48,.48,z,z+26,"#f3ede5");
      for (const side of [-1,1]) {
        const [x,y] = point(side*24,z);
        if (y>height || Math.abs(x)>width*.8) continue;
        const size = Math.min(6, .44+focal*.13/z);
        const light = i>2500 ? "#ffba56" : "#fff5da";
        if (size>.85) glow(c,x,y,size*5,light);
        circle(c,x,y,size,light);
        if (i%90===0) {
          const [tx,ty]=point(side*52,z);
          circle(c,tx,ty,size,"#50aaff");
        }
      }
    }
    for (let z=offset-780; z<offset; z+=30) {
      if (z<1) continue;
      const [x,y]=point(0,z);
      const size=Math.min(4,.6+focal*.12/z);
      if (y<height) circle(c,x,y,size,"#ffdd98");
    }
  }

  function drawInstruments(c,w,h,roll,pitch) {
    const center = h*.425;
    const size = Math.min(w*.24,h*.23);
    c.save();
    c.translate(w/2,center);
    c.shadowBlur = 3;
    c.shadowColor = "#002e43";
    c.lineWidth = 1;
    c.strokeStyle = "#e4fff8cb";
    c.fillStyle = "#e4fff8";
    c.font = "11px monospace";
    c.textAlign = "center";
    c.save();
    c.rotate(-roll);
    for (let i=-3;i<=3;i++) {
      const y = (pitch*10 - i)*size*.27;
      if (Math.abs(y)>size*.76) continue;
      const span = i===0 ? size*.96 : size*.49;
      c.setLineDash(i<0 ? [5,4] : []);
      for (const side of [-1,1]) {
        c.beginPath();
        c.moveTo(side*size*.22,y);
        c.lineTo(side*span,y);
        c.stroke();
      }
      if (i) c.fillText(String(i*5),span+17,y+4);
    }
    c.restore();
    c.beginPath();
    c.arc(0,-2,8,0,Math.PI*2);
    c.moveTo(-8,-2); c.lineTo(-32,-2);
    c.moveTo(8,-2); c.lineTo(32,-2);
    c.moveTo(0,-10); c.lineTo(0,-19);
    c.stroke();
    c.restore();
  }

  let time = 0, frame, lastTick, isPlaying = false, activeStage = -1;
  function render() {
    const viewport = fitCanvas(windscreen);
    if (!viewport) return;
    const {context:c,width:w,height:h} = viewport;
    if (!terrain) {
      terrain = createTerrain();
      clouds = createClouds();
    }
    if (skyWidth !== w || skyHeight !== h) makeSky(w,h);
    const climb = ramp(5,15,time);
    const descent = ramp(24,36,time);
    const heightFactor = climb - descent;
    const feet = Math.round(35000*heightFactor**2);
    const knots = Math.round(150*ramp(0,5.5,time)+305*heightFactor-150*ramp(36,40,time));
    const bank = .21*Math.sin(Math.PI*ramp(8,16,time)) - .16*Math.sin(Math.PI*ramp(21,30,time));
    const pitch = .14*(ramp(4.5,7,time)-ramp(11,15,time))-.075*(ramp(24,28,time)-ramp(34,36,time));
    const horizon = h*(.397+pitch);
    c.save();
    c.translate(w/2,horizon);
    c.rotate(-bank);
    c.drawImage(sky,-sky.width/2 + Math.sin(time*.25)*w*.06*heightFactor,-sky.height*.9);
    if (heightFactor > 0) {
      const upperSky = c.createLinearGradient(0,-h*.42,0,0);
      upperSky.addColorStop(0,"#000927ef");
      upperSky.addColorStop(1,"#17396900");
      c.globalAlpha = heightFactor;
      c.fillStyle = upperSky;
      c.fillRect(-w,-h,2*w,h);
      c.globalAlpha = 1;
    }
    c.fillStyle = "#162942";
    c.fillRect(-w,0,w*2,h);
    const eye = 5+feet*.3048;
    const takeoffDistance = time<6 ? 10*time*time : 360+(time-6)*120;
    const landingDistance = 100*(time-35) - 12.5*Math.max(0,time-36)**2;
    const travel = time<20 ? takeoffDistance : landingDistance;
    const runwayOpacity = 1-ramp(20,800,feet);
    if (feet<7000) drawLayer(c,terrain,w,h,eye,travel,680,1-ramp(550,7000,feet));
    if (runwayOpacity>0) {
      c.save();
      c.globalAlpha = runwayOpacity;
      runway(c,w,h,eye, -travel);
      c.restore();
    }
    if (feet>150) {
      drawLayer(c,clouds,w,h,Math.max(160,eye*.76),time*480,Math.max(2800,eye*2.2),ramp(150,4000,feet));
      flyAboveClouds(c,w,h,time,heightFactor);
    }
    const haze=c.createLinearGradient(0,0,0,h*.29);
    haze.addColorStop(0,"#f0bba680");
    haze.addColorStop(.38,"#7c9dbc29");
    haze.addColorStop(1,"#6782a500");
    c.fillStyle=haze;
    c.fillRect(-w,0,2*w,h*.29);
    c.restore();
    drawInstruments(c,w,h,bank,pitch);
    const stage = route.findLastIndex(item => time >= item.start);
    if (stage !== activeStage) {
      activeStage = stage;
      heading.textContent = jumps[stage].textContent;
      waypoint.href = route[stage].url;
      waypoint.textContent = route[stage].label + " →";
      jumps.forEach((button,index) => button.setAttribute("aria-pressed",index===stage));
    }
    altitude.textContent = feet.toLocaleString("en-CA");
    speed.textContent = knots;
    scrubber.value = time;
    clock.textContent = "0:" + String(Math.floor(time)).padStart(2,"0");
  }

  function tick(now) {
    if (lastTick !== undefined) time = Math.min(duration, time + Math.min(125,now-lastTick)/1000);
    lastTick = now;
    render();
    if (time >= duration) setPlaying(false);
    else frame = requestAnimationFrame(tick);
  }

  function setPlaying(enabled) {
    cancelAnimationFrame(frame);
    isPlaying = enabled;
    lastTick = undefined;
    play.textContent = enabled ? "Pause" : time >= duration ? "Replay" : "Play";
    if (enabled && !document.hidden) frame = requestAnimationFrame(tick);
  }

  function launch(index) {
    time = route[index].start;
    deck.showModal();
    refreshPreview();
    render();
    setPlaying(true);
  }

  document.querySelector("#fly").addEventListener("click", () => launch(0));
  document.querySelectorAll("[data-launch]").forEach((button,index) => {
    button.addEventListener("click", () => launch(index));
  });
  jumps.forEach((button,index) => button.addEventListener("click", () => {
    time = route[index].start;
    render();
    setPlaying(isPlaying);
  }));
  play.addEventListener("click", () => {
    if (time >= duration) time = 0;
    setPlaying(!isPlaying);
  });
  scrubber.addEventListener("input", () => {
    time = Number(scrubber.value);
    setPlaying(false);
    render();
  });
  waypoint.addEventListener("click", () => deck.close());
  deck.addEventListener("close", () => {
    setPlaying(false);
    refreshPreview();
  });
  document.addEventListener("visibilitychange", () => {
    refreshPreview();
    if (deck.open) setPlaying(isPlaying);
  });
  new ResizeObserver(() => {
    if (deck.open) render();
  }).observe(windscreen);
})();
