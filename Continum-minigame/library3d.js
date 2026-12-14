(() => {
  'use strict';
  const host = document.querySelector('#library3d');
  if (!host) return;
  const fallback = document.querySelector('#sceneFallback');
  const badge = document.querySelector('#sceneBadge');
  const halloweenDecor = document.querySelector('#sceneHalloween');
  const cases = [-3.08, 0, 3.08];
  const rowsPerCase = 5;
  let renderer, scene, camera, shelfGroup, pumpkinGroup, spookyGroup, raycaster, medalGroup;
  const medalMeshes=[];
  const holidayGroups={};
  let yaw = 0.56, targetYaw = 0.56, pitch = 0.16, targetPitch = 0.16, distance = 10.4;
  let drag = null, pointerMoved = false;
  const bookMeshes = []; const propMeshes = []; let particles = []; let nightOn = false;
  let hoveredBook = null, sceneTip = null;
  const colors = ['#7c4239','#465d69','#6d764f','#78555a','#a3653d','#4d5680','#75618a','#3f695c','#a84c34','#555b6c','#946e45','#596e76'];
  const mat = (color, roughness=.82, metalness=0) => new THREE.MeshStandardMaterial({color, roughness, metalness});
  function woodTexture(baseColor, grainColor, w=256, h=256) {
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    const g=canvas.getContext('2d');
    g.fillStyle=baseColor;g.fillRect(0,0,w,h);
    // grain lines
    for(let i=0;i<70;i++){
      const x=Math.random()*w, lw=0.6+Math.random()*1.8, alpha=0.04+Math.random()*0.07;
      g.strokeStyle=grainColor.replace('ALPHA',String(alpha));
      g.lineWidth=lw;g.beginPath();
      g.moveTo(x,-10);
      let cy=0;while(cy<h+20){const nx=x+(Math.random()-0.5)*8;g.lineTo(nx,cy);cy+=4+Math.random()*6}
      g.stroke();
    }
    // subtle knots / variation
    for(let i=0;i<8;i++){
      const x=20+Math.random()*(w-40),y=20+Math.random()*(h-40),r=3+Math.random()*7;
      g.fillStyle=`rgba(0,0,0,${0.03+Math.random()*0.05})`;
      g.beginPath();g.ellipse(x,y,r,r*0.6,Math.random(),0,Math.PI*2);g.fill();
    }
    // soft vertical highlight
    const grad=g.createLinearGradient(0,0,w,0);
    grad.addColorStop(0,'rgba(255,255,255,0.03)');grad.addColorStop(0.5,'rgba(255,255,255,0)');grad.addColorStop(1,'rgba(0,0,0,0.04)');
    g.fillStyle=grad;g.fillRect(0,0,w,h);
    const tex=new THREE.CanvasTexture(canvas);tex.wrapS=tex.wrapT=THREE.RepeatWrapping;tex.anisotropy=4;tex.needsUpdate=true;return tex;
  }
  function box(w,h,d,x,y,z,material,parent=scene) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z); mesh.castShadow=true; mesh.receiveShadow=true; parent.add(mesh); return mesh;
  }
  function spineTexture(book, color) {
    const canvas = document.createElement('canvas');
    canvas.width = 160; canvas.height = 640;
    const g = canvas.getContext('2d');

    // Base color with subtle horizontal variation
    g.fillStyle = color;
    g.fillRect(0, 0, 160, 640);
    const baseGrad = g.createLinearGradient(0, 0, 160, 0);
    baseGrad.addColorStop(0, 'rgba(0,0,0,0.12)');
    baseGrad.addColorStop(0.15, 'rgba(0,0,0,0)');
    baseGrad.addColorStop(0.85, 'rgba(0,0,0,0)');
    baseGrad.addColorStop(1, 'rgba(0,0,0,0.15)');
    g.fillStyle = baseGrad;
    g.fillRect(0, 0, 160, 640);

    // Fine vertical grain / leather texture
    for (let i = 0; i < 28; i++) {
      g.fillStyle = `rgba(0,0,0,${0.025 + Math.random() * 0.04})`;
      g.fillRect(3 + i * 5.5, 0, 1 + Math.random(), 640);
    }
    for (let i = 0; i < 18; i++) {
      g.fillStyle = `rgba(255,255,255,${0.015 + Math.random() * 0.025})`;
      g.fillRect(8 + i * 8, 0, 0.8, 640);
    }

    // Gold bands (top & bottom)
    const gold = g.createLinearGradient(0, 0, 160, 0);
    gold.addColorStop(0, 'rgba(180,140,60,0.7)');
    gold.addColorStop(0.5, 'rgba(245,215,140,0.95)');
    gold.addColorStop(1, 'rgba(180,140,60,0.7)');
    g.fillStyle = gold;
    g.fillRect(8, 16, 144, 8);
    g.fillRect(8, 616, 144, 8);
    g.fillStyle = 'rgba(120,90,40,0.5)';
    g.fillRect(8, 24, 144, 2);
    g.fillRect(8, 614, 144, 2);

    // Decorative double border
    g.strokeStyle = 'rgba(255,230,170,0.45)';
    g.lineWidth = 1.8;
    g.strokeRect(14, 38, 132, 564);
    g.strokeStyle = 'rgba(255,220,150,0.25)';
    g.lineWidth = 1;
    g.strokeRect(20, 48, 120, 544);

    // Small ornamental motif near top
    g.fillStyle = 'rgba(240,210,140,0.6)';
    g.beginPath();
    g.moveTo(80, 58); g.lineTo(90, 70); g.lineTo(80, 82); g.lineTo(70, 70);
    g.closePath(); g.fill();
    g.strokeStyle = 'rgba(200,160,80,0.5)'; g.lineWidth = 1; g.stroke();

    // Title
    g.save();
    g.translate(80, 320);
    g.rotate(-Math.PI / 2);
    g.fillStyle = '#fff9ec';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    let font = 26;
    g.font = `bold ${font}px Georgia`;
    while (g.measureText(book.title).width > 480 && font > 12) {
      font--;
      g.font = `bold ${font}px Georgia`;
    }
    // soft shadow for title
    g.fillStyle = 'rgba(0,0,0,0.25)';
    g.fillText(book.title, 1, 1, 480);
    g.fillStyle = '#fff9ec';
    g.fillText(book.title, 0, -4, 480);

    // Author
    g.font = '14px sans-serif';
    g.fillStyle = '#f0d5a0';
    const author = (book.author || 'Continum').split(' ').slice(-1)[0];
    g.fillText(author, 0, 22, 400);

    // Small publisher mark
    g.font = '11px sans-serif';
    g.fillStyle = 'rgba(230,200,140,0.55)';
    g.fillText('CONTINUM', 0, 42, 220);
    g.restore();

    // Bottom ornamental line
    g.strokeStyle = 'rgba(255,220,150,0.35)';
    g.lineWidth = 1;
    g.beginPath(); g.moveTo(40, 600); g.lineTo(120, 600); g.stroke();

    const tex = new THREE.CanvasTexture(canvas);
    tex.needsUpdate = true;
    tex.anisotropy = 4;
    return tex;
  }
function makeRoom() {
    // Dark charcoal upper wall (like the reference photo) + wood wainscoting
    const wallTexture = woodTexture('#3a3a3c', 'rgba(18,14,18,ALPHA)', 512, 512);
    wallTexture.repeat.set(3.2, 1.1);
    const wallGray = new THREE.MeshStandardMaterial({map:wallTexture, color:0x777276, roughness:0.92, metalness:0});
    const wallDark = mat(0x2a2a2c, 0.9);
    const woodPanel = mat(0x4a3428, 0.72);
    const trim = mat(0x3a2820, 0.7);
    // All room planes share the same finish to avoid visible material seams.
    const sideWall = wallGray;
    const ceiling = wallGray;

    // Upper wall (charcoal gray)
    const upper = new THREE.Mesh(new THREE.PlaneGeometry(48, 5.2), wallGray);
    upper.position.set(0, 3.9, -1.22); upper.receiveShadow = false; scene.add(upper);
    // Subtle vertical texture strips on wall
    for (let x = -14; x <= 14; x += 1.8) {
      box(0.04, 5.0, 0.02, x, 3.85, -1.20, wallDark);
    }

    // Lower wainscoting / wood paneling (like the photo)
    const lower = new THREE.Mesh(new THREE.PlaneGeometry(48, 1.55), woodPanel);
    lower.position.set(0, 0.72, -1.18); lower.receiveShadow = false; scene.add(lower);
    // Chair rail / dividing trim
    box(48, 0.10, 0.10, 0, 1.48, -1.12, trim);
    // Vertical panel lines on wainscoting
    for (let x = -14.5; x <= 14.5; x += 1.15) {
      box(0.05, 1.35, 0.04, x, 0.70, -1.14, trim);
    }
    // Baseboard
    box(48, 0.14, 0.12, 0, 0.08, -1.10, trim);

    // Floor with wood texture
    const floorTex = woodTexture('#5c4335', 'rgba(30,15,10,ALPHA)', 512, 512);
    floorTex.repeat.set(6, 4);
    const floorMat = new THREE.MeshStandardMaterial({ map: floorTex, color: 0x5a4032, roughness: 0.82, metalness: 0.02 });
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), floorMat);
    ground.rotation.x = -Math.PI / 2; ground.position.set(0, 0, 3.6); ground.receiveShadow = true; scene.add(ground);
    const floorSeams = new THREE.Group(), seamMat = new THREE.LineBasicMaterial({ color: 0x3b2926, transparent: true, opacity: 0.38 });
    for (let z = -6; z <= 14; z += 0.72) {
      floorSeams.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-16, 0.008, z), new THREE.Vector3(16, 0.008, z)]), seamMat));
    }
    for (let x = -15; x <= 15; x += 2.6)
      for (let z = -5.5; z <= 14; z += 1.44) {
        floorSeams.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x, 0.008, z), new THREE.Vector3(x, 0.008, z + 0.72)]), seamMat));
      }
    scene.add(floorSeams);

    // Side walls to close the scene
    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 7.5), sideWall);
    leftWall.position.set(-9.6, 3.2, 2.5); leftWall.rotation.y = Math.PI / 2; leftWall.receiveShadow = true; scene.add(leftWall);
    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(18, 7.5), sideWall);
    rightWall.position.set(9.6, 3.2, 2.5); rightWall.rotation.y = -Math.PI / 2; rightWall.receiveShadow = true; scene.add(rightWall);
    // Ceiling with subtle beams and molding
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(22, 16), ceiling);
    ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 6.2, 2.5); scene.add(ceil);
    // Ceiling beams
    const beamMat = mat(0x2a2220, 0.8);
    for (let bx = -7; bx <= 7; bx += 3.5) {
      box(0.22, 0.18, 14, bx, 6.05, 2.5, beamMat);
    }
    // Perimeter molding on ceiling
    box(20, 0.12, 0.18, 0, 6.08, -0.9, beamMat);
    box(20, 0.12, 0.18, 0, 6.08, 6.2, beamMat);
    box(0.18, 0.12, 14, -9.2, 6.08, 2.5, beamMat);
    box(0.18, 0.12, 14, 9.2, 6.08, 2.5, beamMat);

    // ===== HANGING LAMP with spider web + wine-red light =====
    const lampGroup = new THREE.Group();
    lampGroup.position.set(0, 5.35, 2.0);
    // Chain
    const chainMat = mat(0x4a4038, 0.5, 0.4);
    for (let i = 0; i < 5; i++) {
      const link = new THREE.Mesh(new THREE.TorusGeometry(0.04, 0.012, 6, 10), chainMat);
      link.position.y = 0.55 - i * 0.11;
      link.rotation.x = (i % 2) * 0.5;
      lampGroup.add(link);
    }
    // Lamp body / shade (dark metal + glass feel)
    const shadeMat = new THREE.MeshStandardMaterial({ color: 0x2a1a1c, roughness: 0.45, metalness: 0.35, transparent: true, opacity: 0.92 });
    const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.42, 0.35, 16, 1, true), shadeMat);
    shade.position.y = -0.05; lampGroup.add(shade);
    // Socket, bulb and inner glow: the bulb is seated inside the shade instead of leaving an empty holder.
    const socket = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.10, 12), mat(0x4b352e, 0.45, 0.25));
    socket.position.y = -0.12; lampGroup.add(socket);
    const bulbMat = new THREE.MeshStandardMaterial({color:0xffe9b2, emissive:0xffa040, emissiveIntensity:1.25, roughness:0.25});
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), bulbMat);
    bulb.scale.set(0.8, 1.15, 0.8); bulb.position.y = -0.22; bulb.castShadow = true; lampGroup.add(bulb);
    const innerGlow = new THREE.Mesh(new THREE.CircleGeometry(0.28, 16), new THREE.MeshBasicMaterial({ color: 0xffb45d, transparent: true, opacity: 0.42 }));
    innerGlow.rotation.x = -Math.PI / 2; innerGlow.position.y = -0.27; lampGroup.add(innerGlow);
    // Bottom rim
    const rimL = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.025, 8, 20), mat(0x3a2a28, 0.4, 0.5));
    rimL.rotation.x = Math.PI / 2; rimL.position.y = -0.22; lampGroup.add(rimL);
    // Wine-red point light
    const wineLight = new THREE.PointLight(0xff9b52, 1.25, 11);
    wineLight.position.set(0, -0.3, 0); lampGroup.add(wineLight);
    const wineLight2 = new THREE.PointLight(0x8b1a2a, 0.30, 7);
    wineLight2.position.set(0, -0.5, 0.3); lampGroup.add(wineLight2);
    // Spider web on the lamp
    const webMat = new THREE.LineBasicMaterial({ color: 0xd0c0c8, transparent: true, opacity: 0.55 });
    for (let spoke = 0; spoke < 8; spoke++) {
      const a = (spoke / 8) * Math.PI * 2;
      const pts = [new THREE.Vector3(0, 0.15, 0), new THREE.Vector3(Math.cos(a) * 0.55, -0.15, Math.sin(a) * 0.55)];
      lampGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), webMat));
    }
    for (let ring = 1; ring <= 3; ring++) {
      const r = ring * 0.16;
      const pts = [];
      for (let i = 0; i <= 24; i++) {
        const a = (i / 24) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * r, 0.12 - ring * 0.08, Math.sin(a) * r));
      }
      lampGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), webMat));
    }
    // Small spider on the web
    const spiderBody = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), mat(0x1a1210, 0.7));
    spiderBody.position.set(0.28, 0.0, 0.2); lampGroup.add(spiderBody);
    scene.add(lampGroup);
    // Side columns
    const colMat = mat(0x3a2e2c, 0.75);
    for (const sx of [-6.8, 6.8]) {
      box(0.45, 5.8, 0.45, sx, 2.7, -0.3, colMat);
      box(0.55, 0.18, 0.55, sx, 5.55, -0.3, colMat);
      box(0.55, 0.12, 0.55, sx, 0.12, -0.3, colMat);
    }
    box(0.8, 5.5, 0.8, -8.9, 2.6, -0.6, sideWall);
    box(0.8, 5.5, 0.8, 8.9, 2.6, -0.6, sideWall);

    // ===== RICH ORNATE RUG =====
    const rug = document.createElement('canvas'); rug.width = 512; rug.height = 512;
    const g = rug.getContext('2d');
    // base deep burgundy / wine
    g.fillStyle = '#4a1a22'; g.fillRect(0, 0, 512, 512);
    // outer border gold
    g.strokeStyle = '#a07840'; g.lineWidth = 14; g.strokeRect(18, 18, 476, 476);
    g.strokeStyle = '#6a3028'; g.lineWidth = 4; g.strokeRect(32, 32, 448, 448);
    // inner medallion
    g.strokeStyle = '#8a5a30'; g.lineWidth = 3; g.beginPath(); g.arc(256, 256, 140, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = '#c09a50'; g.lineWidth = 2; g.beginPath(); g.arc(256, 256, 110, 0, Math.PI * 2); g.stroke();
    // corner ornaments
    g.fillStyle = '#7a4030';
    for (const [cx, cy] of [[80, 80], [432, 80], [80, 432], [432, 432]]) {
      g.beginPath(); g.moveTo(cx, cy - 25); g.lineTo(cx + 20, cy); g.lineTo(cx, cy + 25); g.lineTo(cx - 20, cy); g.closePath(); g.fill();
    }
    // subtle pattern dots
    g.fillStyle = 'rgba(160,100,60,0.25)';
    for (let i = 0; i < 40; i++) {
      g.beginPath(); g.arc(60 + Math.random() * 392, 60 + Math.random() * 392, 2 + Math.random() * 3, 0, Math.PI * 2); g.fill();
    }
    const rugTex = new THREE.CanvasTexture(rug);
    const rugMesh = new THREE.Mesh(new THREE.PlaneGeometry(6.8, 3.6), new THREE.MeshStandardMaterial({ map: rugTex, roughness: 0.95 }));
    rugMesh.rotation.x = -Math.PI / 2; rugMesh.position.set(0, 0.018, 2.6); rugMesh.receiveShadow = true; scene.add(rugMesh);

    // ===== VICTORIAN SOFA (Halloween-friendly dark velvet) =====
    const sofaGroup = new THREE.Group();
    sofaGroup.position.set(4.45, 0, 3.85);
    const velvet = mat(0x2a1520, 0.78);          // deep wine/velvet
    const woodLeg = mat(0x3a2a20, 0.55, 0.1);
    const cushion = mat(0x3a1a28, 0.82);
    // Seat base
    const seat = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.28, 0.95), velvet);
    seat.position.set(0, 0.42, 0); seat.castShadow = true; seat.receiveShadow = true; sofaGroup.add(seat);
    // Seat cushion
    const seatCush = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.14, 0.85), cushion);
    seatCush.position.set(0, 0.60, 0.02); seatCush.castShadow = true; sofaGroup.add(seatCush);
    // Backrest
    const back = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.95, 0.22), velvet);
    back.position.set(0, 0.95, -0.42); back.castShadow = true; sofaGroup.add(back);
    // Back cushion detail
    const backCush = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.7, 0.12), cushion);
    backCush.position.set(0, 0.95, -0.28); sofaGroup.add(backCush);
    // Arms
    for (const sx of [-1, 1]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.55, 0.95), velvet);
      arm.position.set(sx * 1.35, 0.65, 0); arm.castShadow = true; sofaGroup.add(arm);
      // arm top curve suggestion
      const armTop = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.9, 10), velvet);
      armTop.rotation.x = Math.PI / 2; armTop.position.set(sx * 1.35, 0.95, 0); sofaGroup.add(armTop);
    }
    // Legs
    for (const [lx, lz] of [[-1.15, 0.35], [1.15, 0.35], [-1.15, -0.35], [1.15, -0.35]]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.32, 8), woodLeg);
      leg.position.set(lx, 0.16, lz); leg.castShadow = true; sofaGroup.add(leg);
    }
    // Throw pillows
    const pillowMat = mat(0x5a2030, 0.7);
    for (const px of [-0.7, 0.7]) {
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.35, 0.18), pillowMat);
      pillow.position.set(px, 0.85, -0.15); pillow.rotation.z = px * 0.15; pillow.castShadow = true; sofaGroup.add(pillow);
    }
    // Small blanket draped
    const blanket = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.06, 0.7), mat(0x4a3038, 0.85));
    blanket.position.set(0.9, 0.72, 0.15); blanket.rotation.y = -0.25; sofaGroup.add(blanket);
    scene.add(sofaGroup);

    // Side table next to sofa
    const tableWood = mat(0x4a3428, 0.6, 0.05);
    box(0.7, 0.06, 0.55, 6.35, 0.55, 3.65, tableWood);
    for (const [tx, tz] of [[6.20, 3.80], [6.50, 3.80], [6.20, 3.50], [6.50, 3.50]]) {
      box(0.06, 0.55, 0.06, tx, 0.27, tz, tableWood);
    }
    // Candle on side table
    const brass = mat(0xc39553, 0.35, 0.5);
    box(0.1, 0.03, 0.1, 6.35, 0.58, 3.65, brass);
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, 0.22, 8), brass);
    stem.position.set(6.35, 0.72, 3.65); scene.add(stem);
    const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.2, 10), mat(0xe8d8c0, 0.8));
    candle.position.set(6.35, 0.92, 3.65); scene.add(candle);
    const flameMat = new THREE.MeshStandardMaterial({ color: 0xffb743, emissive: 0xff6a18, emissiveIntensity: 1.6, roughness: 0.4 });
    const flame = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), flameMat);
    flame.scale.set(0.7, 1.3, 0.7); flame.position.set(6.35, 1.06, 3.65); scene.add(flame);
    const tGlow = new THREE.PointLight(0xff8c35, 0.25, 3); tGlow.position.set(6.35, 1.1, 3.75); scene.add(tGlow);
  }
function makeVase(x,y,z,scale,color) {
    const profile=[new THREE.Vector2(.02,0),new THREE.Vector2(.15,0),new THREE.Vector2(.22,.12),new THREE.Vector2(.19,.27),new THREE.Vector2(.10,.39),new THREE.Vector2(.09,.50),new THREE.Vector2(.12,.51)];
    const vase=new THREE.Mesh(new THREE.LatheGeometry(profile,20),mat(color,.42));vase.position.set(x,y,z);vase.scale.setScalar(scale);vase.castShadow=true;scene.add(vase);
  }
  function makePlant(x,y,z,scale=1) {
    const pot=mat(0xb87852,.48), rim=mat(0xd59a69,.42), leaf=mat(0x315a3b,.84), leaf2=mat(0x557b4d,.82), stemMat=mat(0x304b31,.9);
    const pg=new THREE.Mesh(new THREE.CylinderGeometry(.16*scale,.12*scale,.24*scale,16),pot);pg.position.set(x,y+.12*scale,z);pg.castShadow=true;scene.add(pg);
    const pr=new THREE.Mesh(new THREE.TorusGeometry(.145*scale,.018*scale,8,20),rim);pr.rotation.x=Math.PI/2;pr.position.set(x,y+.245*scale,z);scene.add(pr);
    for(let i=0;i<7;i++){const a=i*Math.PI*2/7, stem=new THREE.Mesh(new THREE.CylinderGeometry(.012*scale,.018*scale,.34*scale,7),stemMat);stem.position.set(x+Math.cos(a)*.055*scale,y+.42*scale,z+Math.sin(a)*.055*scale);stem.rotation.z=Math.sin(a)*.28;stem.rotation.x=-Math.cos(a)*.18;scene.add(stem);const mesh=new THREE.Mesh(new THREE.SphereGeometry(.12*scale,12,8),i%2?leaf:leaf2);mesh.scale.set(.72,1.45,.22);mesh.position.set(x+Math.cos(a)*.16*scale,y+.59*scale,z+Math.sin(a)*.13*scale);mesh.rotation.z=Math.cos(a)*.55;mesh.rotation.y=a;mesh.castShadow=true;scene.add(mesh)}
  }
  function makeGlobe(x,y,z,scale=1) {
    const mount=mat(0xc49a58,.5),ocean=mat(0x3c7892,.4);
    const sphere=new THREE.Mesh(new THREE.SphereGeometry(.19*scale,20,16),ocean);sphere.position.set(x,y+.27*scale,z);sphere.castShadow=true;scene.add(sphere);
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(.04*scale,.10*scale,.16*scale,10),mount);foot.position.set(x,y+.08*scale,z);foot.castShadow=true;scene.add(foot);
  }
  function makeFrame(x, y, z, style = 0, scale = 1) {
    // style: 0=rect gold, 1=octagon dark, 2=oval, 3=square ornate, 4=black frame
    const frames = [
      { outer: 0xb48b53, inner: 0xf0e0c0, accent: 0x8a4030 },
      { outer: 0x8a7040, inner: 0xe8d8b8, accent: 0x5a4030 },
      { outer: 0xc9a868, inner: 0xf5e8d0, accent: 0x6a4a30 },
      { outer: 0xa08050, inner: 0xeee0c8, accent: 0x4a3028 },
      { outer: 0x2a2a2c, inner: 0xd8d0c0, accent: 0x1a1a1c }
    ];
    const f = frames[style % frames.length];
    const frameMat = mat(f.outer, 0.45, 0.15);
    const paperMat = mat(f.inner, 0.9);
    const accentMat = mat(f.accent, 0.7);

    const fw = 0.52 * scale, fh = 0.62 * scale, fd = 0.06 * scale;
    // Outer frame
    box(fw, fh, fd, x, y + fh * 0.5, z, frameMat);
    // Inner mat / paper
    box(fw * 0.72, fh * 0.72, fd * 0.4, x, y + fh * 0.5, z + fd * 0.55, paperMat);
    // Portrait silhouette (simple figure suggestion)
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.07 * scale, 12, 10), accentMat);
    head.position.set(x, y + fh * 0.58, z + fd * 0.9);
    head.castShadow = true; scene.add(head);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.09 * scale, 0.12 * scale, 0.18 * scale, 10), accentMat);
    body.position.set(x, y + fh * 0.38, z + fd * 0.9);
    body.castShadow = true; scene.add(body);
    // Small decorative corner marks
    if (style % 2 === 0) {
      for (const [sx, sy] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) {
        box(0.04 * scale, 0.04 * scale, 0.02, x + sx * fw * 0.38, y + fh * 0.5 + sy * fh * 0.38, z + fd * 0.7, mat(0xd4b06a, 0.3, 0.5));
      }
    }
  }

  function makeOvalFrame(x, y, z, scale = 1) {
    const frameMat = mat(0xc9a868, 0.4, 0.2);
    const paperMat = mat(0xf0e4c8, 0.92);
    const accentMat = mat(0x5a4030, 0.75);
    // Approximate oval with scaled box + circle portrait
    const group = new THREE.Group();
    const outer = new THREE.Mesh(new THREE.CylinderGeometry(0.28 * scale, 0.28 * scale, 0.05, 24), frameMat);
    outer.rotation.x = Math.PI / 2;
    outer.position.set(0, 0, 0);
    group.add(outer);
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(0.22 * scale, 0.22 * scale, 0.04, 24), paperMat);
    inner.rotation.x = Math.PI / 2;
    inner.position.set(0, 0, 0.02);
    group.add(inner);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 12, 10), accentMat);
    head.position.set(0, 0.04 * scale, 0.04);
    group.add(head);
    group.position.set(x, y, z);
    group.castShadow = true;
    scene.add(group);
  }
function makeStack(x,y,z,seed) {
    for(let i=0;i<3;i++){
      const width=.5+(i%2)*.11,mesh=new THREE.Mesh(new THREE.BoxGeometry(width,.10,.30),mat(colors[(seed+i)%colors.length],.9));
      mesh.position.set(x+(i%2?-.025:.02),y+.06+i*.105,z);mesh.rotation.y=(i%2?-.06:.04);mesh.castShadow=true;scene.add(mesh);
    }
  }
  function addRoomDecor() {
    // ===== FRAMED PORTRAITS across the wall (matching the photo) =====
    // Top row - various styles
    makeFrame(-5.2, 3.55, -1.05, 0, 1.15);   // left large
    makeFrame(-2.8, 3.85, -1.05, 1, 0.95);   // octagon-ish
    makeFrame(-0.6, 3.50, -1.05, 4, 1.05);   // dark frame
    makeFrame(1.8, 3.80, -1.05, 2, 0.9);
    makeFrame(4.2, 3.55, -1.05, 0, 1.1);
    makeFrame(6.0, 3.90, -1.05, 3, 0.85);

    // Mid row
    makeOvalFrame(-4.0, 2.85, -1.02, 0.95);
    makeFrame(-1.5, 2.70, -1.05, 3, 0.8);
    makeFrame(0.9, 2.95, -1.05, 1, 0.75);
    makeOvalFrame(3.2, 2.75, -1.02, 0.9);
    makeFrame(5.5, 2.85, -1.05, 4, 0.8);

    // Lower accents near shelves
    makeFrame(-6.0, 2.15, -1.05, 2, 0.7);
    makeOvalFrame(6.5, 2.20, -1.02, 0.7);

    // ===== CANDLES with holders (like the photo) =====
    const brass = mat(0xc39553, 0.35, 0.5);
    const mount = mat(0x3b2424, 0.8);
    const flameMat = new THREE.MeshStandardMaterial({ color: 0xffb743, emissive: 0xff6a18, emissiveIntensity: 1.8, roughness: 0.4 });
    const candlePositions = [
      [-7.2, 1.55, 0.35], [7.2, 1.55, 0.35],
      [-5.5, 0.15, 1.4], [5.5, 0.15, 1.4],
      [0, 4.55, -0.9]
    ];
    candlePositions.forEach(([cx, cy, cz], i) => {
      // candlestick base
      box(0.12, 0.04, 0.12, cx, cy, cz, brass);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.35, 10), brass);
      stem.position.set(cx, cy + 0.20, cz); stem.castShadow = true; scene.add(stem);
      // candle
      const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.28, 12), mat(0xe7d5b7, 0.8));
      candle.position.set(cx, cy + 0.48, cz); scene.add(candle);
      // flame
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), flameMat);
      flame.scale.set(0.7, 1.4, 0.7); flame.position.set(cx, cy + 0.68, cz); scene.add(flame);
      const glow = new THREE.PointLight(0xff8c35, 0.28, 3.5);
      glow.position.set(cx, cy + 0.7, cz + 0.2); scene.add(glow);
    });

    // ===== SMALL PROPS on / near shelves (spread throughout) =====
    // Green vase with sunflower-ish bloom + dark feathers
    function makeHalloweenVase(x, y, z, scale = 1) {
      const vase = new THREE.Mesh(new THREE.LatheGeometry([
        new THREE.Vector2(0.02, 0), new THREE.Vector2(0.12, 0), new THREE.Vector2(0.16, 0.08),
        new THREE.Vector2(0.14, 0.22), new THREE.Vector2(0.08, 0.35), new THREE.Vector2(0.09, 0.42)
      ], 16), mat(0x2a4a35, 0.4, 0.1));
      vase.position.set(x, y, z); vase.scale.setScalar(scale); vase.castShadow = true; scene.add(vase);
      // sunflower head
      const flower = new THREE.Mesh(new THREE.CylinderGeometry(0.08 * scale, 0.08 * scale, 0.03, 16), mat(0xd4a020, 0.6));
      flower.rotation.x = Math.PI / 2; flower.position.set(x, y + 0.48 * scale, z); scene.add(flower);
      const center = new THREE.Mesh(new THREE.SphereGeometry(0.04 * scale, 10, 8), mat(0x3a2a10, 0.8));
      center.position.set(x, y + 0.48 * scale, z + 0.02); scene.add(center);
      // dark feathers
      for (let i = 0; i < 3; i++) {
        const feather = new THREE.Mesh(new THREE.ConeGeometry(0.02 * scale, 0.35 * scale, 6), mat(0x1a1a1c, 0.7));
        feather.position.set(x + (i - 1) * 0.06 * scale, y + 0.55 * scale, z - 0.05);
        feather.rotation.z = (i - 1) * 0.35; feather.rotation.x = -0.4;
        scene.add(feather);
      }
    }
    makeHalloweenVase(-3.4, 0, 1.15, 0.9);
    makeHalloweenVase(3.6, 0, 1.15, 0.85);
    makeHalloweenVase(0, 4.35, -0.15, 0.7);

    // Vintage radio / wooden box
    function makeRadio(x, y, z) {
      box(0.55, 0.32, 0.28, x, y + 0.16, z, mat(0x5a4030, 0.65));
      box(0.48, 0.18, 0.02, x, y + 0.20, z + 0.15, mat(0x2a2a2c, 0.8)); // speaker grille
      // knobs
      for (const kx of [-0.15, 0.15]) {
        const knob = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.03, 10), mat(0xc9a05e, 0.3, 0.5));
        knob.rotation.x = Math.PI / 2; knob.position.set(x + kx, y + 0.08, z + 0.15); scene.add(knob);
      }
    }
    makeRadio(-1.8, 0, 1.35);
    makeRadio(5.0, 0, 1.30);

    // Small teddy bear (simplified)
    function makeBear(x, y, z, scale = 1) {
      const fur = mat(0x8a6a45, 0.9);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.09 * scale, 12, 10), fur);
      body.scale.set(1, 1.15, 0.9); body.position.set(x, y + 0.12 * scale, z); body.castShadow = true; scene.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.07 * scale, 12, 10), fur);
      head.position.set(x, y + 0.26 * scale, z); scene.add(head);
      // ears
      for (const s of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.SphereGeometry(0.03 * scale, 8, 6), fur);
        ear.position.set(x + s * 0.055 * scale, y + 0.32 * scale, z); scene.add(ear);
      }
    }
    makeBear(1.2, -0.02, 1.25, 0.95);
    makeBear(-5.8, -0.02, 1.15, 0.8);

    // Stack of books on surfaces
    function makeBookStack(x, y, z, n = 3) {
      const cols = [0x5a3030, 0x3a4a5a, 0x4a3a2a, 0x2a3a4a, 0x5a4a30];
      for (let i = 0; i < n; i++) {
        const w = 0.28 + (i % 2) * 0.06;
        box(w, 0.06, 0.20, x + (i % 2 ? 0.02 : -0.01), y + 0.03 + i * 0.065, z, mat(cols[i % cols.length], 0.75));
      }
    }
    makeBookStack(2.4, 0, 1.30, 4);
    makeBookStack(-4.5, 0, 1.25, 3);
    makeBookStack(6.5, 0, 1.20, 3);
    makeBookStack(-0.5, 4.35, 0.15, 2);

    // Small plants / dried elements
    makePlant(-6.5, 4.35, -0.15, 0.7);
    makePlant(6.5, 4.35, -0.15, 0.7);
    // A small, grounded still-life on the shelves: every prop uses the board height as its base.
    const shelfDecor = new THREE.Group(); scene.add(shelfDecor);
    const decorWood = mat(0x5a3b2d, .72), decorGold = mat(0xc79a58, .34, .45);
    function shelfVase(x, shelfY, z, color, scale=1) {
      const vase=new THREE.Mesh(new THREE.CylinderGeometry(.10*scale,.14*scale,.22*scale,14),mat(color,.48));
      vase.position.set(x,shelfY+.17*scale,z); vase.castShadow=true; shelfDecor.add(vase);
      for(let i=0;i<4;i++){const stem=new THREE.Mesh(new THREE.CylinderGeometry(.008*scale,.012*scale,.26*scale,6),mat(0x3d5935,.9));stem.position.set(x+(i-1.5)*.045*scale,shelfY+.40*scale,z);stem.rotation.z=(i-1.5)*.18; shelfDecor.add(stem);const leaf=new THREE.Mesh(new THREE.SphereGeometry(.055*scale,10,7),mat(i%2?0x6f8d57:0x456d45,.88));leaf.scale.set(.55,1.35,.25);leaf.position.set(x+(i-1.5)*.07*scale,shelfY+.52*scale,z);leaf.rotation.z=(i-1.5)*.25;shelfDecor.add(leaf)}
    }
    function shelfBookStack(x,shelfY,z,scale=1){for(let i=0;i<3;i++){const b=box(.42*scale,.065*scale,.25*scale,x+(i%2)*.03,shelfY+.09*scale+i*.07*scale,z,mat([0x6f3e35,0x3c5561,0x776044][i],.7),shelfDecor);b.rotation.y=(i%2?.08:-.05);}}
    shelfVase(-4.95,3.38,.56,0x8c5d47,.9); shelfVase(4.90,2.56,.56,0x64734b,.82);
    shelfBookStack(-1.85,1.74,.57,.82); shelfBookStack(1.70,3.38,.57,.76);

    // ===== EXTRA REALISTIC HALLOWEEN PROPS =====
    // Skulls
    function makeSkull(x, y, z, scale = 1) {
      const bone = mat(0xe8dcc8, 0.75);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.11 * scale, 14, 12), bone);
      skull.scale.set(1, 1.1, 1.15); skull.position.set(x, y + 0.12 * scale, z); skull.castShadow = true; scene.add(skull);
      // eye sockets
      const dark = mat(0x1a1210, 0.9);
      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.SphereGeometry(0.035 * scale, 8, 6), dark);
        eye.position.set(x + s * 0.04 * scale, y + 0.14 * scale, z + 0.09 * scale); scene.add(eye);
      }
      // jaw suggestion
      const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.12 * scale, 0.04 * scale, 0.08 * scale), bone);
      jaw.position.set(x, y + 0.04 * scale, z + 0.04 * scale); scene.add(jaw);
    }
    makeSkull(-3.8, 0, 1.45, 0.9);
    makeSkull(4.4, 0, 1.40, 0.75);
    makeSkull(1.6, 4.40, 0.1, 0.55);

    // Crow / black bird on shelf
    function makeCrow(x, y, z, scale = 1) {
      const black = mat(0x1a1518, 0.65);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.08 * scale, 12, 10), black);
      body.scale.set(1.3, 0.9, 0.85); body.position.set(x, y, z); body.castShadow = true; scene.add(body);
      const head = new THREE.Mesh(new THREE.SphereGeometry(0.05 * scale, 10, 8), black);
      head.position.set(x + 0.09 * scale, y + 0.04 * scale, z); scene.add(head);
      // beak
      const beak = new THREE.Mesh(new THREE.ConeGeometry(0.02 * scale, 0.08 * scale, 6), mat(0x2a2a20, 0.7));
      beak.rotation.z = -Math.PI / 2; beak.position.set(x + 0.15 * scale, y + 0.03 * scale, z); scene.add(beak);
      // tail
      const tail = new THREE.Mesh(new THREE.ConeGeometry(0.04 * scale, 0.14 * scale, 6), black);
      tail.rotation.z = Math.PI / 2; tail.position.set(x - 0.12 * scale, y - 0.01 * scale, z); scene.add(tail);
    }
    makeCrow(-5.2, 4.55, 0.05, 0.9);
    makeCrow(5.0, 4.52, 0.0, 0.75);

    // Potion bottles
    function makePotion(x, y, z, color, scale = 1) {
      const glass = new THREE.MeshStandardMaterial({ color, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.75 });
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.05 * scale, 0.06 * scale, 0.18 * scale, 12), glass);
      bottle.position.set(x, y + 0.09 * scale, z); bottle.castShadow = true; scene.add(bottle);
      const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.025 * scale, 0.04 * scale, 0.08 * scale, 10), glass);
      neck.position.set(x, y + 0.20 * scale, z); scene.add(neck);
      const cork = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * scale, 0.03 * scale, 0.04 * scale, 8), mat(0x6a4a28, 0.8));
      cork.position.set(x, y + 0.26 * scale, z); scene.add(cork);
      // liquid glow
      const liquid = new THREE.PointLight(color, 0.15, 1.5);
      liquid.position.set(x, y + 0.08 * scale, z); scene.add(liquid);
    }
    makePotion(-0.9, 0, 1.35, 0x2a8a4a, 1.0);
    makePotion(-0.55, 0, 1.40, 0x6a2a8a, 0.85);
    makePotion(3.0, 0, 1.38, 0x8a2a2a, 0.9);
    makePotion(-4.0, 4.40, 0.15, 0x2a6a8a, 0.7);

    // Candles cluster on floor / surfaces (extra)
    function makeCandleCluster(x, y, z) {
      const brass = mat(0xc39553, 0.35, 0.5);
      const flameMat = new THREE.MeshStandardMaterial({ color: 0xffb743, emissive: 0xff6a18, emissiveIntensity: 1.5, roughness: 0.4 });
      for (let i = 0; i < 3; i++) {
        const ox = (i - 1) * 0.14;
        const h = 0.18 + i * 0.06;
        const candle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, h, 10), mat(0xe8d8c0, 0.8));
        candle.position.set(x + ox, y + h / 2, z); scene.add(candle);
        const flame = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), flameMat);
        flame.scale.set(0.7, 1.3, 0.7); flame.position.set(x + ox, y + h + 0.04, z); scene.add(flame);
      }
      const glow = new THREE.PointLight(0xff8c35, 0.22, 2.5);
      glow.position.set(x, y + 0.35, z + 0.15); scene.add(glow);
    }
    makeCandleCluster(-5.5, 0, 1.55);
    makeCandleCluster(5.8, 0, 1.50);
    makeCandleCluster(0.0, 0, 1.75);

    // Old books open on the side
    function makeOpenBook(x, y, z) {
      const page = mat(0xf0e8d8, 0.9);
      const cover = mat(0x4a3028, 0.7);
      box(0.35, 0.02, 0.28, x - 0.12, y + 0.01, z, page);
      box(0.35, 0.02, 0.28, x + 0.12, y + 0.01, z, page);
      box(0.02, 0.03, 0.28, x, y + 0.015, z, cover);
    }
    makeOpenBook(6.15, 0.58, 3.60);  // on side table
    makeOpenBook(2.2, 0, 1.45);

    // Wooden chest / trunk
    function makeChest(x, y, z, scale = 1) {
      const wood = mat(0x5a4030, 0.65);
      const metal = mat(0x6a5a40, 0.4, 0.4);
      box(0.7 * scale, 0.35 * scale, 0.4 * scale, x, y + 0.18 * scale, z, wood);
      box(0.72 * scale, 0.04 * scale, 0.42 * scale, x, y + 0.38 * scale, z, wood); // lid
      // metal bands
      box(0.74 * scale, 0.03 * scale, 0.05 * scale, x, y + 0.12 * scale, z + 0.2 * scale, metal);
      box(0.74 * scale, 0.03 * scale, 0.05 * scale, x, y + 0.28 * scale, z + 0.2 * scale, metal);
      // lock
      box(0.08 * scale, 0.06 * scale, 0.04 * scale, x, y + 0.22 * scale, z + 0.22 * scale, metal);
    }
    makeChest(-6.5, 0.0, 1.6, 1.0);
    makeChest(6.8, 0.0, 1.55, 0.9);

    // Wall sconces with wine-red glow
    function makeSconce(x, y, z) {
      const brass = mat(0xb89050, 0.35, 0.55);
      box(0.08, 0.25, 0.06, x, y, z, brass);
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 8), brass);
      arm.rotation.z = Math.PI / 2; arm.position.set(x + 0.12, y + 0.05, z); scene.add(arm);
      const cup = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.04, 0.08, 10), brass);
      cup.position.set(x + 0.22, y + 0.05, z); scene.add(cup);
      const flameMat = new THREE.MeshStandardMaterial({ color: 0xff6060, emissive: 0x8b1a2a, emissiveIntensity: 1.2, roughness: 0.4 });
      const flame = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), flameMat);
      flame.position.set(x + 0.22, y + 0.14, z); scene.add(flame);
      const glow = new THREE.PointLight(0x8b1a2a, 0.35, 3.5);
      glow.position.set(x + 0.25, y + 0.15, z + 0.2); scene.add(glow);
    }
    makeSconce(-7.5, 3.2, -1.05);
    makeSconce(7.5, 3.2, -1.05);
    makeSconce(-7.5, 2.0, -1.05);
    makeSconce(7.5, 2.0, -1.05);
  }
function addBookcases() {
    // High quality wood materials with procedural grain
    const woodTex = woodTexture('#e2d4bc', 'rgba(90,60,40,ALPHA)', 256, 512);
    const shelfTex = woodTexture('#f3ebe0', 'rgba(120,90,60,ALPHA)', 256, 128);
    const darkTex = woodTexture('#4a3530', 'rgba(20,10,8,ALPHA)', 128, 256);
    const wood = new THREE.MeshStandardMaterial({map:woodTex, color:0xe8d9c4, roughness:0.58, metalness:0.02});
    const sideMat = new THREE.MeshStandardMaterial({map:woodTex, color:0xd8c8b0, roughness:0.62, metalness:0.02});
    const shelf = new THREE.MeshStandardMaterial({map:shelfTex, color:0xf7f0e3, roughness:0.52, metalness:0.01});
    const back = new THREE.MeshStandardMaterial({map:darkTex, color:0x5c4640, roughness:0.85, metalness:0});
    const edge = mat(0xc4b090, 0.55, 0.08);
    const dark = mat(0x3a2a28, 0.75);
    const trimGold = mat(0xc9a05e, 0.32, 0.55);
    const brass = mat(0xd4b06a, 0.28, 0.65);
    
    cases.forEach((cx, unit) => {
      const w = 2.92, depth = 1.02, height = 4.52, centerY = 2.22;

      // Back panel (recessed)
      box(w - 0.22, height - 0.12, 0.10, cx, centerY, -0.46, back);

      // Outer side panels (thicker, more solid)
      box(0.20, height, depth, cx - w/2 + 0.10, centerY, 0.02, wood);
      box(0.20, height, depth, cx + w/2 - 0.10, centerY, 0.02, wood);

      // Inner side faces / shadow panels
      box(0.035, height - 0.18, 0.04, cx - w/2 + 0.22, centerY, 0.52, edge);
      box(0.035, height - 0.18, 0.04, cx + w/2 - 0.22, centerY, 0.52, edge);

      // Central vertical divider (structural)
      box(0.05, height - 0.25, 0.05, cx, centerY, 0.44, edge);
      // Small horizontal braces on the divider
      for (let r = 0; r < rowsPerCase; r++) {
        const by = 0.10 + r * 0.82 + 0.41;
        box(0.18, 0.025, 0.04, cx, by, 0.46, edge);
      }

      // Shelves (5 rows + top)
      for (let row = 0; row <= rowsPerCase; row++) {
        const y = 0.10 + row * 0.82;
        // Main shelf board
        box(w - 0.32, 0.115, depth - 0.04, cx, y, 0.01, shelf);
        // Front edge / lip (thicker, golden accent)
        box(w - 0.34, 0.035, 0.045, cx, y - 0.055, 0.51, edge);
        box(w - 0.36, 0.018, 0.022, cx, y + 0.052, 0.52, trimGold);
        // Rear shadow strip
        box(w - 0.34, 0.03, 0.03, cx, y + 0.055, -0.48, dark);
        // Small support brackets under each shelf
        box(0.08, 0.06, 0.08, cx - w/2 + 0.28, y - 0.08, 0.35, edge);
        box(0.08, 0.06, 0.08, cx + w/2 - 0.28, y - 0.08, 0.35, edge);
        if (row < rowsPerCase) {
          box(0.08, 0.06, 0.08, cx, y - 0.08, 0.35, edge);
        }
      }

      // Top cornice (multi-layer for elegance)
      box(w + 0.06, 0.10, depth + 0.10, cx, 4.42, 0.02, wood);
      box(w + 0.12, 0.055, depth + 0.16, cx, 4.50, 0.02, wood);
      box(w + 0.02, 0.03, depth + 0.06, cx, 4.36, 0.52, edge);
      // Decorative top molding strip
      box(w - 0.10, 0.025, 0.03, cx, 4.33, 0.54, trimGold);

      // Base / plinth
      box(w + 0.08, 0.14, depth + 0.10, cx, 0.02, 0.02, wood);
      box(w + 0.04, 0.04, depth + 0.06, cx, 0.10, 0.52, edge);
      box(w - 0.10, 0.025, 0.03, cx, 0.13, 0.54, trimGold);

      // Vertical front posts (elegant frame)
      box(0.07, height - 0.3, 0.07, cx - w/2 + 0.22, centerY, 0.52, edge);
      box(0.07, height - 0.3, 0.07, cx + w/2 - 0.22, centerY, 0.52, edge);

      // Brass corner caps on top
      box(0.24, 0.07, 0.24, cx - w/2 + 0.11, 4.55, 0.0, brass);
      box(0.24, 0.07, 0.24, cx + w/2 - 0.11, 4.55, 0.0, brass);

      // Small brass feet
      box(0.16, 0.05, 0.16, cx - w/2 + 0.14, -0.05, 0.35, brass);
      box(0.16, 0.05, 0.16, cx + w/2 - 0.14, -0.05, 0.35, brass);
      box(0.16, 0.05, 0.16, cx - w/2 + 0.14, -0.05, -0.25, brass);
      box(0.16, 0.05, 0.16, cx + w/2 - 0.14, -0.05, -0.25, brass);

      // Brass knobs on lower side (for units that face each other)
      if (unit < 2) {
        const knob = new THREE.Mesh(new THREE.SphereGeometry(0.055, 16, 14), brass);
        knob.position.set(cx + (unit === 0 ? 1.40 : -1.40), 0.22, 0.56);
        knob.castShadow = true;
        scene.add(knob);
        // small stem
        const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.02, 0.04, 8), brass);
        stem.position.set(cx + (unit === 0 ? 1.40 : -1.40), 0.18, 0.54);
        scene.add(stem);
      }
    });
  }
  function show2DFallback(reason='WebGL indisponível') {
    if (!fallback) return;
    host.classList.add('webgl-fallback');
    fallback.classList.add('fallback-library');
    fallback.hidden=false;
    fallback.replaceChildren();
    const head=document.createElement('div'); head.className='fallback-library-head';
    const title=document.createElement('strong'); title.textContent='Estante em modo compatível'; head.appendChild(title);
    const desc=document.createElement('span'); desc.textContent='A aceleração 3D não está disponível aqui, mas sua biblioteca continua funcionando.'; head.appendChild(desc);
    const hint=document.createElement('small'); hint.textContent='Clique em qualquer livro para abrir a leitura.'; head.appendChild(hint);
    fallback.appendChild(head);
    const row=document.createElement('div'); row.className='fallback-book-row';
    const books=window.ContinumGame?.getBooks?.()||[];
    books.slice(0,18).forEach(book=>{
      const card=document.createElement('button'); card.type='button'; card.className='fallback-book'; card.style.setProperty('--book-color',book.color||'#6f463b');
      const prog=bookProgress(book); card.classList.toggle('is-complete',prog.completed);
      const title=document.createElement('b'); title.textContent=book.title; card.appendChild(title);
      const author=document.createElement('small'); author.textContent=book.author||'Autor(a) independente'; card.appendChild(author);
      const status=document.createElement('span'); status.textContent=prog.completed?'✓ Concluído':prog.ratio?`${Math.round(prog.ratio*100)}% lido`:'Não iniciado'; card.appendChild(status);
      card.addEventListener('click',()=>{if(book.unlock&&window.ContinumGame.getPasses()<book.unlock){window.ContinumGame.notify(`Este livro precisa de ${book.unlock} passe(s) para ser aberto.`);return}window.ContinumGame.openBook(book)});
      row.appendChild(card);
    });
    if(!books.length){const empty=document.createElement('p');empty.textContent='Os livros PDF completos continuam disponíveis nas prateleiras abaixo.';row.appendChild(empty)}
    fallback.appendChild(row);
    const note=document.createElement('small'); note.className='fallback-library-note'; note.textContent=`Motivo técnico: ${reason}. Para voltar ao 3D, ative WebGL no navegador e recarregue a página.`; fallback.appendChild(note);
    window.__continum2DFallback=()=>show2DFallback(reason);
  }
  function bookProgress(book) {
    const state = window.ContinumGame?.getState?.() || {};
    const progress = state.progress?.[book.id] || {};
    const total = Math.max(1, book.pages || 1);
    const visited = Array.isArray(progress.pages) ? progress.pages.length / total : 0;
    const lastPage = Number(progress.lastPage || 0) / total;
    const completed = (state.completedBooks || []).includes(book.id);
    return {ratio: completed ? 1 : Math.min(1, Math.max(visited, lastPage)), completed};
  }
  function makeBookStatus(mesh, book, width, height, depth) {
    const status = bookProgress(book);
    const group = new THREE.Group();
    group.name = 'book-status';
    const ribbonMat = new THREE.MeshStandardMaterial({color:0xe0b35d, roughness:.48, metalness:.25, transparent:true, opacity:status.ratio > 0 && !status.completed ? .95 : 0});
    const ribbon = new THREE.Mesh(new THREE.BoxGeometry(Math.min(.055,width*.28), height*.72, .018), ribbonMat);
    ribbon.position.set(width*.18, -height*.06, depth/2+.014);
    group.add(ribbon);
    const dustMat = new THREE.MeshBasicMaterial({color:0xd6c7b1, transparent:true, opacity:status.ratio === 0 ? .38 : 0, depthWrite:false});
    for (const [dx,dy] of [[-.13,.32],[.02,.38],[.12,.27]]) {
      const mote = new THREE.Mesh(new THREE.SphereGeometry(.012,6,5), dustMat.clone());
      mote.position.set(width*dx, height*dy, depth/2+.012); group.add(mote);
    }
    if (status.completed) {
      const sealCanvas=document.createElement('canvas'); sealCanvas.width=96; sealCanvas.height=96;
      const g=sealCanvas.getContext('2d'); g.fillStyle='#d7a84f'; g.beginPath(); g.arc(48,48,42,0,Math.PI*2); g.fill();
      g.strokeStyle='#fff1bd'; g.lineWidth=4; g.stroke(); g.fillStyle='#4b3424'; g.font='bold 48px serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText('✓',48,49);
      const seal=new THREE.Mesh(new THREE.PlaneGeometry(Math.min(.19,width*.72),Math.min(.19,height*.38)), new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(sealCanvas),transparent:true,depthWrite:false}));
      seal.position.set(0, height*.18, depth/2+.022); group.add(seal);
    }
    mesh.add(group);
    mesh.userData.statusGroup=group;
    mesh.userData.status={ratio:status.ratio,completed:status.completed};
  }
  function refreshBookStatuses() {
    for (const entry of bookMeshes) {
      const next=bookProgress(entry.book); entry.mesh.userData.status=next;
      const group=entry.mesh.userData.statusGroup; if (!group) continue;
      const ribbon=group.children[0]; if (ribbon?.material) ribbon.material.opacity=next.ratio>0&&!next.completed?.95:0;
      for (let i=1;i<group.children.length;i++) if (group.children[i]?.material && i<4) group.children[i].material.opacity=next.ratio===0?.38:0;
      const seal=group.children.find(x=>x!==ribbon && x.geometry?.type==='PlaneGeometry'); if (seal) seal.visible=next.completed;
    }
  }
  function updateBookHover(e) {
    if (!renderer || !camera || drag) return;
    const r=renderer.domElement.getBoundingClientRect(), pointer=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);
    raycaster.setFromCamera(pointer,camera);
    const hit=raycaster.intersectObjects(bookMeshes.map(x=>x.mesh),false)[0];
    const next=hit ? bookMeshes.find(x=>x.mesh===hit.object) : null;
    if (next===hoveredBook) return;
    hoveredBook=next;
    if (!sceneTip) return;
    if (next) {
      const status=next.mesh.userData.status||bookProgress(next.book);
      const pct=Math.round(status.ratio*100);
      sceneTip.textContent=`${next.book.title} · ${status.completed?'Concluído':pct?`${pct}% lido`:'Ainda não iniciado'}`;
      sceneTip.hidden=false; sceneTip.style.left=`${Math.max(10,Math.min(host.clientWidth-220,e.clientX-r.left+14))}px`; sceneTip.style.top=`${Math.max(52,e.clientY-r.top+14)}px`;
    } else sceneTip.hidden=true;
  }
  function addBooks(books) {
    if(!shelfGroup)return;
    for(const object of bookMeshes){shelfGroup.remove(object.mesh);object.mesh.geometry.dispose();object.mesh.material.forEach(m=>{if(m.map)m.map.dispose();m.dispose()})}
    bookMeshes.length=0;
    const visibleBooks=books.slice(0,60),totalCells=cases.length*rowsPerCase,slotWidth=.31,gap=.045;
    visibleBooks.forEach((book,index)=>{
      const cell=index%totalCells,slot=Math.floor(index/totalCells),unit=Math.min(cases.length-1,Math.floor(cell/rowsPerCase)),row=cell%rowsPerCase,cx=cases[unit];
      const onCell=Math.floor((visibleBooks.length-1-cell)/totalCells)+1;
      const pageRatio=Math.max(0,Math.min(1,((book.pages||180)-40)/760));
      const width=slotWidth+pageRatio*.075+((index*13)%5)*.008,height=.46+pageRatio*.20+((index*17)%13)/140,depth=.22+pageRatio*.025,color=book.color||colors[index%colors.length];
      const groupWidth=onCell*slotWidth+(onCell-1)*gap,side=cell%2===0?-1:1;
      const startX=side<0?cx-1.26:cx+1.26-groupWidth;
      const x=startX+slot*(slotWidth+gap)+width/2,y=.10+row*.82+.08+height/2;
      const spineMat=new THREE.MeshStandardMaterial({map:spineTexture(book,color),roughness:.55,metalness:.06});
      const coverMat=mat(color,.68,0.03);
      const pagesMat=mat(0xf5eee3,.88);
      // slightly varied depth for realism
      const d = depth + ((index*7)%4)*0.012;
      const mesh=new THREE.Mesh(new THREE.BoxGeometry(width,height,d),[coverMat,coverMat,pagesMat,pagesMat,spineMat,coverMat]);
      mesh.position.set(x,y,0.24);
      mesh.rotation.z=((index%5)-2)*0.012;
      mesh.rotation.y=((index%3)-1)*0.035;
      mesh.castShadow=true;mesh.receiveShadow=true;
      mesh.userData.book=book;
      mesh.userData.base={x,y,z:0.24,rz:mesh.rotation.z,ry:mesh.rotation.y};
      shelfGroup.add(mesh);
      makeBookStatus(mesh,book,width,height,d);
      bookMeshes.push({mesh,book});
    });
    refreshBookStatuses();
    if(badge)badge.innerHTML=`📚 <span>${visibleBooks.length} livros · 3 estantes · 15 prateleiras</span>`;
  }
  function addSpookyDetails() {
    spookyGroup = new THREE.Group(); scene.add(spookyGroup);

    // ===== HANGING ROPE with twigs (like the photo top) =====
    const ropeMat = mat(0x6a5a45, 0.9);
    // main horizontal rope across the top of the wall
    const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 14, 8), ropeMat);
    rope.rotation.z = Math.PI / 2;
    rope.position.set(0, 5.55, -1.05);
    rope.castShadow = true; spookyGroup.add(rope);

    // hanging twigs / branches
    const twigMat = mat(0x4a3a28, 0.85);
    for (let i = 0; i < 9; i++) {
      const tx = -6 + i * 1.5 + (i % 2) * 0.2;
      const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.008, 0.55 + (i % 3) * 0.15, 6), twigMat);
      twig.position.set(tx, 5.25, -1.0);
      twig.rotation.z = (i % 2 ? 0.4 : -0.35);
      twig.rotation.x = 0.2;
      spookyGroup.add(twig);
      // small secondary twigs
      const tw2 = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.005, 0.25, 5), twigMat);
      tw2.position.set(tx + 0.1, 5.15, -0.95);
      tw2.rotation.z = 0.8; spookyGroup.add(tw2);
    }

    // Hanging small pumpkin from the rope (center-left like the photo)
    const hangPump = new THREE.Group();
    hangPump.position.set(-2.2, 5.05, -0.95);
    const hpBody = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), mat(0xe07020, 0.7));
    hpBody.scale.set(1, 0.88, 0.9); hangPump.add(hpBody);
    const hpStem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.03, 0.08, 6), mat(0x4a6030, 0.8));
    hpStem.position.y = 0.14; hangPump.add(hpStem);
    // string
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.35, 6), mat(0x5a4a35, 0.9));
    string.position.y = 0.35; hangPump.add(string);
    spookyGroup.add(hangPump);

    // Another hanging pumpkin further right
    const hangPump2 = hangPump.clone();
    hangPump2.position.set(3.5, 5.10, -0.95);
    hangPump2.scale.setScalar(0.85);
    spookyGroup.add(hangPump2);

    // Subtle spider webs in corners (keep some atmosphere)
    const webMat = new THREE.LineBasicMaterial({ color: 0xc8b8c0, transparent: true, opacity: 0.35 });
    for (const side of [-1, 1]) {
      const cx = side * 7.2, cy = 5.3, cz = -1.0;
      for (let spoke = 0; spoke < 6; spoke++) {
        const a = spoke * Math.PI / 3;
        spookyGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(cx, cy, cz),
          new THREE.Vector3(cx + Math.cos(a) * 0.7, cy + Math.sin(a) * 0.55, cz)
        ]), webMat));
      }
    }

    // More spider webs on shelves and corners
    for (const wx of [-3.2, 0, 3.2]) {
      const cy = 4.7, cz = 0.45;
      for (let spoke = 0; spoke < 5; spoke++) {
        const a = spoke * Math.PI / 2.5 - 0.4;
        spookyGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(wx, cy, cz),
          new THREE.Vector3(wx + Math.cos(a) * 0.5, cy - 0.35 + Math.sin(a) * 0.25, cz + 0.15)
        ]), webMat));
      }
    }

    // Bats hanging / flying silhouettes near ceiling
    function makeBat(x, y, z, scale = 1) {
      const black = mat(0x1a1215, 0.7);
      const body = new THREE.Mesh(new THREE.SphereGeometry(0.05 * scale, 8, 6), black);
      body.scale.set(1, 0.7, 0.6); body.position.set(x, y, z); spookyGroup.add(body);
      for (const s of [-1, 1]) {
        const wing = new THREE.Mesh(new THREE.ConeGeometry(0.12 * scale, 0.28 * scale, 4), black);
        wing.rotation.z = s * 1.1; wing.rotation.y = s * 0.3;
        wing.position.set(x + s * 0.14 * scale, y + 0.02 * scale, z);
        spookyGroup.add(wing);
      }
    }
    makeBat(-3.5, 5.6, 1.5, 1.0);
    makeBat(2.8, 5.75, 2.2, 0.85);
    makeBat(-1.0, 5.5, 3.0, 0.7);
    makeBat(5.5, 5.4, 0.8, 0.9);
    makeBat(-6.0, 5.3, 2.5, 0.75);
  }
  function addBadgeMedals(){
    medalGroup=new THREE.Group();scene.add(medalGroup);
    const plaque=box(9.8,.42,.12,0,4.75,-.86,mat(0x39252a,.65),medalGroup);
    plaque.receiveShadow=true;
    const emblems=window.ContinumGame?.getBadges?.()||[];
    for(let i=0;i<8;i++){
      const x=-4.25+i*1.215,coin=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.07,28),new THREE.MeshStandardMaterial({color:0x524144,metalness:.6,roughness:.35,emissive:0x100a08,emissiveIntensity:.15}));
      coin.rotation.x=Math.PI/2;coin.position.set(x,4.75,-.72);coin.castShadow=true;coin.userData.badgeId=emblems[i]?.id||String(i);medalGroup.add(coin);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.174,.025,8,28),new THREE.MeshStandardMaterial({color:0xa88252,metalness:.55,roughness:.35}));ring.position.set(x,4.75,-.66);medalGroup.add(ring);medalMeshes.push(coin);
      if(emblems[i]?.icon){const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const g=canvas.getContext('2d');g.fillStyle='#38292d';g.beginPath();g.arc(64,64,58,0,Math.PI*2);g.fill();g.font='68px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(emblems[i].icon,64,67);const tex=new THREE.CanvasTexture(canvas),face=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));face.position.set(x,4.75,-.615);medalGroup.add(face)}
    }
    updateBadgeMedals();
  }
  function updateBadgeMedals(e){if(!medalMeshes.length)return;const list=e?.detail?.definitions||window.ContinumGame?.getBadges?.()||[],earned=new Set(e?.detail?.earned||list.filter(b=>b.earned).map(b=>b.id));for(const mesh of medalMeshes){const got=earned.has(mesh.userData.badgeId);mesh.material.color.set(got?0xe1af50:0x504449);mesh.material.emissive.set(got?0x633a08:0x100a08);mesh.material.emissiveIntensity=got?.45:.12}}
  function addHolidayDecor(){
    const palette={natal:[0xc33d3d,0x2b8756,0xe4bd69],junina:[0xd94e36,0xe7b93f,0x3384a1,0x57864c],carnaval:[0xad49cc,0xf0bc36,0x31a7bd,0xe64b83]};
    for(const [season,colors] of Object.entries(palette)){
      const group=new THREE.Group();scene.add(group);holidayGroups[season]=group;
      for(let i=0;i<13;i++){const x=-5.4+i*.9,y=4.72-Math.sin(i/12*Math.PI)*.3,z=-.78,color=colors[i%colors.length];let mesh;
        if(season==='junina'){mesh=new THREE.Mesh(new THREE.ConeGeometry(.15,.27,3),mat(color,.68));mesh.rotation.z=Math.PI;mesh.position.set(x,y-.13,z)}
        else if(season==='natal'){mesh=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),new THREE.MeshStandardMaterial({color,metalness:.35,roughness:.36,emissive:color,emissiveIntensity:.12}));mesh.position.set(x,y,z)}
        else{mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(.10,0),new THREE.MeshStandardMaterial({color,metalness:.22,roughness:.48}));mesh.rotation.set(i*.23,i*.31,i*.12);mesh.position.set(x,y,z)}
        mesh.castShadow=true;group.add(mesh);
      }
      const cord=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:25},(_,i)=>new THREE.Vector3(-5.55+i*.462,4.72-Math.sin((i/24)*Math.PI)*.3,-.8))),new THREE.LineBasicMaterial({color:season==='natal'?0xc7a866:0x6d4a34}));group.add(cord);
    }
  }
  function addPumpkins() {
    pumpkinGroup = new THREE.Group(); scene.add(pumpkinGroup);

    function makeJackOLantern(x, y, z, scale = 1, carved = true) {
      const p = new THREE.Group(); p.position.set(x, y, z); pumpkinGroup.add(p);
      const fruit = new THREE.Mesh(new THREE.SphereGeometry(0.28 * scale, 20, 16), mat(0xe07020, 0.7));
      fruit.scale.set(1, 0.85, 0.9); fruit.castShadow = true; p.add(fruit);
      // ridges
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2;
        const ridge = new THREE.Mesh(new THREE.SphereGeometry(0.26 * scale, 8, 8), mat(0xd06018, 0.75));
        ridge.scale.set(0.15, 0.82, 0.9);
        ridge.position.set(Math.cos(a) * 0.22 * scale, 0, Math.sin(a) * 0.18 * scale);
        p.add(ridge);
      }
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.03 * scale, 0.05 * scale, 0.12 * scale, 8), mat(0x4a6030, 0.8));
      stem.position.y = 0.25 * scale; stem.rotation.z = 0.15; stem.castShadow = true; p.add(stem);
      if (carved) {
        const eyeMat = new THREE.MeshStandardMaterial({ color: 0x1a1008, roughness: 1, emissive: 0xff6600, emissiveIntensity: 0.35 });
        // triangle eyes
        for (const s of [-1, 1]) {
          const eye = new THREE.Mesh(new THREE.ConeGeometry(0.05 * scale, 0.07 * scale, 3), eyeMat);
          eye.position.set(s * 0.09 * scale, 0.06 * scale, 0.24 * scale);
          eye.rotation.x = Math.PI; eye.rotation.z = s * 0.2;
          p.add(eye);
        }
        // smile
        const mouth = new THREE.Mesh(new THREE.TorusGeometry(0.08 * scale, 0.02 * scale, 6, 10, Math.PI), eyeMat);
        mouth.position.set(0, -0.06 * scale, 0.24 * scale); mouth.rotation.x = 0.3; mouth.rotation.z = Math.PI;
        p.add(mouth);
        // inner glow
        const glow = new THREE.PointLight(0xff7a20, 0.4, 2.2);
        glow.position.set(0, 0, 0.1); p.add(glow);
      }
      return p;
    }

    // Floor pumpkins near the shelves (like the photo)
    makeJackOLantern(-2.6, 0.25, 1.55, 1.05, true);
    makeJackOLantern(2.8, 0.214, 1.50, 0.9, true);
    makeJackOLantern(0.3, 0.167, 1.65, 0.7, true);
    makeJackOLantern(-6.0, 0.202, 1.40, 0.85, true);
    makeJackOLantern(6.2, 0.190, 1.35, 0.8, false);

    // Small ones on higher ledges
    makeJackOLantern(-4.5, 4.55, -0.2, 0.45, false);
    makeJackOLantern(4.5, 4.55, -0.2, 0.4, false);
  }
function addSpookyDetails(){spookyGroup=new THREE.Group();scene.add(spookyGroup);const webMat=new THREE.LineBasicMaterial({color:0xd8c7d1,transparent:true,opacity:.48});for(const side of [-1,1]){const cx=side*6.35,cy=4.62,cz=-1.01;for(let spoke=0;spoke<7;spoke++){const a=spoke*Math.PI/3;spookyGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(cx,cy,cz),new THREE.Vector3(cx+Math.cos(a)*.82,cy+Math.sin(a)*.72,cz)]),webMat))}for(let ring=1;ring<=4;ring++){const pts=[];for(let i=0;i<=56;i++){const a=i/56*Math.PI*2,r=ring/4;pts.push(new THREE.Vector3(cx+Math.cos(a)*.82*r,cy+Math.sin(a)*.72*r,cz))}spookyGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts),webMat))}}const batMat=mat(0x17131d,.82);for(let i=0;i<5;i++){const group=new THREE.Group(),x=-4.2+i*2.08,y=4.88-(i%2)*.18,body=new THREE.Mesh(new THREE.SphereGeometry(.075,8,7),batMat);body.scale.set(.6,1.5,.5);group.add(body);for(const dir of [-1,1]){const wing=new THREE.Mesh(new THREE.ConeGeometry(.19,.48,3),batMat);wing.position.set(dir*.17,.04,0);wing.rotation.z=dir*-1.1;group.add(wing)}group.position.set(x,y,-.96);group.rotation.z=i%2?-.15:.15;spookyGroup.add(group)}const sparkleMat=new THREE.PointsMaterial({color:0xffd8a0,size:.035,transparent:true,opacity:.55}),positions=[];for(let i=0;i<110;i++)positions.push((Math.random()-.5)*13,Math.random()*4.8+.2,Math.random()*4-.8);const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));spookyGroup.add(new THREE.Points(dustGeo,sparkleMat))}
  function addBadgeMedals(){
    medalGroup=new THREE.Group();scene.add(medalGroup);
    const plaque=box(9.8,.42,.12,0,4.75,-.86,mat(0x39252a,.65),medalGroup);
    plaque.receiveShadow=true;
    const emblems=window.ContinumGame?.getBadges?.()||[];
    for(let i=0;i<8;i++){
      const x=-4.25+i*1.215,coin=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.07,28),new THREE.MeshStandardMaterial({color:0x524144,metalness:.6,roughness:.35,emissive:0x100a08,emissiveIntensity:.15}));
      coin.rotation.x=Math.PI/2;coin.position.set(x,4.75,-.72);coin.castShadow=true;coin.userData.badgeId=emblems[i]?.id||String(i);medalGroup.add(coin);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(.174,.025,8,28),new THREE.MeshStandardMaterial({color:0xa88252,metalness:.55,roughness:.35}));ring.position.set(x,4.75,-.66);medalGroup.add(ring);medalMeshes.push(coin);
      if(emblems[i]?.icon){const canvas=document.createElement('canvas');canvas.width=128;canvas.height=128;const g=canvas.getContext('2d');g.fillStyle='#38292d';g.beginPath();g.arc(64,64,58,0,Math.PI*2);g.fill();g.font='68px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(emblems[i].icon,64,67);const tex=new THREE.CanvasTexture(canvas),face=new THREE.Mesh(new THREE.PlaneGeometry(.22,.22),new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));face.position.set(x,4.75,-.615);medalGroup.add(face)}
    }
    updateBadgeMedals();
  }
  function updateBadgeMedals(e){if(!medalMeshes.length)return;const list=e?.detail?.definitions||window.ContinumGame?.getBadges?.()||[],earned=new Set(e?.detail?.earned||list.filter(b=>b.earned).map(b=>b.id));for(const mesh of medalMeshes){const got=earned.has(mesh.userData.badgeId);mesh.material.color.set(got?0xe1af50:0x504449);mesh.material.emissive.set(got?0x633a08:0x100a08);mesh.material.emissiveIntensity=got?.45:.12}}
  function addHolidayDecor(){
    const palette={natal:[0xc33d3d,0x2b8756,0xe4bd69],junina:[0xd94e36,0xe7b93f,0x3384a1,0x57864c],carnaval:[0xad49cc,0xf0bc36,0x31a7bd,0xe64b83]};
    for(const [season,colors] of Object.entries(palette)){
      const group=new THREE.Group();scene.add(group);holidayGroups[season]=group;
      for(let i=0;i<13;i++){const x=-5.4+i*.9,y=4.72-Math.sin(i/12*Math.PI)*.3,z=-.78,color=colors[i%colors.length];let mesh;
        if(season==='junina'){mesh=new THREE.Mesh(new THREE.ConeGeometry(.15,.27,3),mat(color,.68));mesh.rotation.z=Math.PI;mesh.position.set(x,y-.13,z)}
        else if(season==='natal'){mesh=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),new THREE.MeshStandardMaterial({color,metalness:.35,roughness:.36,emissive:color,emissiveIntensity:.12}));mesh.position.set(x,y,z)}
        else{mesh=new THREE.Mesh(new THREE.IcosahedronGeometry(.10,0),new THREE.MeshStandardMaterial({color,metalness:.22,roughness:.48}));mesh.rotation.set(i*.23,i*.31,i*.12);mesh.position.set(x,y,z)}
        mesh.castShadow=true;group.add(mesh);
      }
      const cord=new THREE.Line(new THREE.BufferGeometry().setFromPoints(Array.from({length:25},(_,i)=>new THREE.Vector3(-5.55+i*.462,4.72-Math.sin((i/24)*Math.PI)*.3,-.8))),new THREE.LineBasicMaterial({color:season==='natal'?0xc7a866:0x6d4a34}));group.add(cord);
    }
  }
  function addPumpkins() {
    pumpkinGroup=new THREE.Group();scene.add(pumpkinGroup);
    for(const x of [-4.45,4.45]){
      const p=new THREE.Group();p.position.set(x,.266,1.18);pumpkinGroup.add(p);
      const fruit=new THREE.Mesh(new THREE.SphereGeometry(.32,20,16),mat(0xef792c,.72));fruit.scale.set(1,.83,.86);fruit.castShadow=true;p.add(fruit);
      const stem=new THREE.Mesh(new THREE.CylinderGeometry(.035,.055,.13,8),mat(0x55683c));stem.position.y=.28;stem.rotation.z=.16;stem.castShadow=true;p.add(stem);
      const eyeMat=new THREE.MeshStandardMaterial({color:0x2c1b16,roughness:1});
      for(const ex of [-.105,.105]){const eye=new THREE.Mesh(new THREE.ConeGeometry(.045,.10,3),eyeMat);eye.position.set(ex,.035,.265);eye.rotation.x=.35;p.add(eye)}
      const mouth=new THREE.Mesh(new THREE.BoxGeometry(.12,.035,.018),eyeMat);mouth.position.set(0,-.095,.272);p.add(mouth);
    }
  }
  function resize(){if(!renderer||!camera)return;const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));camera.aspect=w/h;camera.updateProjectionMatrix()}
  function setSeason(){const season=document.body.dataset.season||'',page=document.body.dataset.page||'',spooky=season==='halloween'||page==='terror';if(pumpkinGroup)pumpkinGroup.visible=spooky;if(spookyGroup)spookyGroup.visible=spooky;if(medalGroup)medalGroup.visible=spooky;if(halloweenDecor)halloweenDecor.hidden=!spooky;for(const[key,group]of Object.entries(holidayGroups))group.visible=!spooky&&season===key;if(scene)scene.background.set(spooky?0x21151e:season==='natal'?0x1c3029:season==='junina'?0x5a3524:season==='carnaval'?0x342044:0x352426)}
  function update(){requestAnimationFrame(update);targetYaw=Math.max(-1.05,Math.min(1.05,targetYaw));targetPitch=Math.max(-.12,Math.min(.28,targetPitch));distance=Math.max(7.8,Math.min(13.5,distance));yaw+=(targetYaw-yaw)*.08;pitch+=(targetPitch-pitch)*.08;camera.position.set(Math.sin(yaw)*distance,2.28+pitch*distance*.85,Math.cos(yaw)*distance);camera.lookAt(0,2.22,0);
    // particles
    const t=performance.now()*0.001;
    for(const p of particles){if(p.userData.kind==='leaf'){p.position.y-=0.004;p.position.x+=Math.sin(t+p.userData.phase)*0.003;p.rotation.z+=0.01;if(p.position.y<-0.2)p.position.y=5.8;}
      if(p.userData.kind==='smoke'){p.position.y+=0.006;p.material.opacity=0.25+Math.sin(t*2+p.userData.phase)*0.1;if(p.position.y>p.userData.baseY+0.6)p.position.y=p.userData.baseY;}}
    for(const entry of bookMeshes){const m=entry.mesh,b=m.userData.base;if(!b)continue;const active=entry===hoveredBook;m.position.x+=(b.x+(active?.045:0)-m.position.x)*.18;m.position.y+=(b.y+(active?.018:0)-m.position.y)*.18;m.position.z+=(b.z+(active?.045:0)-m.position.z)*.18;m.rotation.z+=(b.rz+(active?-.055:0)-m.rotation.z)*.18;m.rotation.y+=(b.ry+(active?.035:0)-m.rotation.y)*.18;}
    renderer.render(scene,camera)}
  function pick(e){const r=renderer.domElement.getBoundingClientRect(),pointer=new THREE.Vector2(((e.clientX-r.left)/r.width)*2-1,-((e.clientY-r.top)/r.height)*2+1);raycaster.setFromCamera(pointer,camera);
    // props first
    const propHit=raycaster.intersectObjects(propMeshes,false)[0];
    if(propHit){const id=propHit.object.userData.propId;if(id){window.ContinumGame?.onPropClick?.(id);window.ContinumGame?.notify?.(propHit.object.userData.tip||'Objeto interativo');return;}}
    const hit=raycaster.intersectObjects(bookMeshes.map(x=>x.mesh),false)[0];if(!hit)return;const book=hit.object.userData.book;if(book.unlock&&window.ContinumGame.getPasses()<book.unlock){window.ContinumGame.notify(`Este livro precisa de ${book.unlock} passe(s) para ser aberto.`);return}window.ContinumGame.openBook(book,bookScreenOrigin(hit.object,camera,renderer))}
  function bookScreenOrigin(mesh,camera,renderer){try{const box=new THREE.Box3().setFromObject(mesh),r=renderer.domElement.getBoundingClientRect(),v=new THREE.Vector3();let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z]){v.set(x,y,z).project(camera);const sx=r.left+(v.x+1)/2*r.width,sy=r.top+(1-v.y)/2*r.height;x0=Math.min(x0,sx);x1=Math.max(x1,sx);y0=Math.min(y0,sy);y1=Math.max(y1,sy)}const prev=mesh.visible;return{rect:{left:x0,top:y0,width:x1-x0,height:y1-y0},hide:()=>{mesh.visible=false},show:()=>{mesh.visible=prev}}}catch(e){return undefined}}
  function bind(){const canvas=renderer.domElement;canvas.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY};pointerMoved=false;canvas.setPointerCapture(e.pointerId)});canvas.addEventListener('pointermove',e=>{updateBookHover(e);if(!drag)return;const dx=e.clientX-drag.lastX,dy=e.clientY-drag.lastY;if(Math.abs(e.clientX-drag.x)+Math.abs(e.clientY-drag.y)>4)pointerMoved=true;targetYaw=Math.max(-1.05,Math.min(1.05,targetYaw-dx*.0055));targetPitch=Math.max(-.12,Math.min(.28,targetPitch+dy*.0028));drag.lastX=e.clientX;drag.lastY=e.clientY});canvas.addEventListener('pointerup',e=>{if(drag&&!pointerMoved)pick(e);drag=null});canvas.addEventListener('pointercancel',()=>{drag=null});canvas.addEventListener('wheel',e=>{e.preventDefault();distance=Math.max(7.8,Math.min(13.5,distance+Math.sign(e.deltaY)*.55))},{passive:false});canvas.addEventListener('pointerleave',()=>{if(!drag)canvas.style.cursor='grab';hoveredBook=null;if(sceneTip)sceneTip.hidden=true});canvas.addEventListener('pointermove',()=>canvas.style.cursor=drag?'grabbing':'grab');
    const left=document.querySelector('#sceneLeft'),right=document.querySelector('#sceneRight'),out=document.querySelector('#sceneZoomOut'),inside=document.querySelector('#sceneZoomIn');if(left)left.onclick=()=>{targetYaw=Math.max(-1.05,targetYaw-.38)};if(right)right.onclick=()=>{targetYaw=Math.min(1.05,targetYaw+.38)};if(out)out.onclick=()=>distance=Math.min(13.5,distance+.9);if(inside)inside.onclick=()=>distance=Math.max(7.8,distance-.9);
  }
  function init(){
    if(!window.THREE){show2DFallback('Three.js não carregou');return}
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});}catch(error){console.error('WebGL não pôde iniciar.',error);show2DFallback('o navegador bloqueou ou não oferece WebGL');return}
    renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.setClearColor(0x352426,1);host.prepend(renderer.domElement);renderer.domElement.setAttribute('aria-label','Biblioteca tridimensional com três estantes. Arraste para girar, role ou use os botões para zoom e clique num livro completo para ler.');
    sceneTip=document.createElement('div');sceneTip.className='scene-book-tip';sceneTip.hidden=true;sceneTip.setAttribute('aria-live','polite');host.appendChild(sceneTip);
    scene=new THREE.Scene();scene.background=new THREE.Color(0x352426);camera=new THREE.PerspectiveCamera(34,1,.1,50);
    scene.add(new THREE.HemisphereLight(0xffe8e0,0x1a1014,.72));
    const key=new THREE.DirectionalLight(0xffe0c8,1.05);key.position.set(-3.5,7.5,6.5);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-9;key.shadow.camera.right=9;key.shadow.camera.top=9;key.shadow.camera.bottom=-5;key.shadow.bias=-0.0003;scene.add(key);
    const fill=new THREE.DirectionalLight(0xd0b8c0,.28);fill.position.set(5.5,4.2,3.5);scene.add(fill);
    const warm=new THREE.PointLight(0xffb070,.28,12);warm.position.set(0,4.2,2.5);scene.add(warm);
    const rim=new THREE.PointLight(0x8b3040,.18,10);rim.position.set(0,3.5,-1.2);scene.add(rim);
    try{
    makeRoom();addBookcases();shelfGroup=new THREE.Group();scene.add(shelfGroup);addRoomDecor();addPumpkins();addSpookyDetails();addBadgeMedals();addHolidayDecor();raycaster=new THREE.Raycaster();addBooks(window.ContinumGame?.getBooks?.()||[]);
    addParticles();addSecretBook();addQuoteFrames();markInteractiveProps();
    if(window.ContinumGame?.isNight?.())applyNightMode(true);
    }catch(err){console.error('Erro ao montar a cena 3D:',err);show2DFallback('erro ao montar a cena 3D');return;}
    fallback.hidden=true;bind();new ResizeObserver(resize).observe(host);resize();setSeason();update();
  }
  
  function addParticles(){
    // falling leaves
    const leafMat=new THREE.MeshStandardMaterial({color:0x8a4a20,roughness:0.9,transparent:true,opacity:0.85});
    for(let i=0;i<18;i++){
      const leaf=new THREE.Mesh(new THREE.PlaneGeometry(0.12,0.08),leafMat.clone());
      leaf.position.set(-6+Math.random()*12,1+Math.random()*4.5,0.5+Math.random()*4);
      leaf.userData={kind:'leaf',phase:Math.random()*6};
      leaf.castShadow=false;scene.add(leaf);particles.push(leaf);
    }
    // candle smoke puffs near known candle areas
    const smokeMat=new THREE.MeshBasicMaterial({color:0xaaa8a0,transparent:true,opacity:0.2});
    for(const [sx,sy,sz] of [[-5.5,0.5,1.55],[5.8,0.5,1.5],[0,0.5,1.75],[-2.4,1.2,4.0]]){
      const s=new THREE.Mesh(new THREE.SphereGeometry(0.06,6,6),smokeMat.clone());
      s.position.set(sx,sy,sz);s.userData={kind:'smoke',phase:Math.random()*4,baseY:sy};
      scene.add(s);particles.push(s);
    }
  }
  function registerProp(mesh,id,tip){
    mesh.userData.propId=id;mesh.userData.tip=tip;propMeshes.push(mesh);
  }
  function addSecretBook(){
    const color='#1a0a0c';
    const spine=new THREE.MeshStandardMaterial({map:spineTexture({title:'Grimório Sombrio',author:'Anônimo'},color),roughness:.5,metalness:.1});
    const cover=mat(0x1a0a0c,.6,0.05),pages=mat(0xe8d8c0,.9);
    const mesh=new THREE.Mesh(new THREE.BoxGeometry(0.28,0.52,0.18),[cover,cover,pages,pages,spine,cover]);
    mesh.position.set(0,2.55,0.35);mesh.castShadow=true;mesh.userData.book={id:'secret-grimorio',title:'Grimório Sombrio',author:'Anônimo',genre:'Terror',pages:3,color,unlock:0,desc:'Um volume que só se revela a quem completa as missões do salão.'};
    mesh.visible=false;shelfGroup.add(mesh);bookMeshes.push({mesh,book:mesh.userData.book});
    mesh.userData.isSecret=true;
    window.__secretBookMesh=mesh;
  }
  function addQuoteFrames(){
    const quotes=(window.ContinumGame?.getQuotes?.()||[]).slice(0,4);
    quotes.forEach((q,i)=>{
      const x=-5.5+i*3.5, y=5.1, z=-1.05;
      const frame=mat(0x8a7040,.5,0.15), paper=mat(0xf5ecd8,.92);
      box(0.7,0.4,0.05,x,y,z,frame);
      box(0.58,0.3,0.02,x,y,z+0.03,paper);
      // canvas text
      const c=document.createElement('canvas');c.width=256;c.height=128;const g=c.getContext('2d');
      g.fillStyle='#f5ecd8';g.fillRect(0,0,256,128);
      g.fillStyle='#3a2a20';g.font='12px Georgia';g.textAlign='center';
      const text=(q.text||'').slice(0,90);const words=text.split(' ');let line='',lines=[],lw=0;
      words.forEach(w=>{const t=line?line+' '+w:w;if(g.measureText(t).width>220){lines.push(line);line=w;}else line=t;});
      if(line)lines.push(line);lines.slice(0,4).forEach((ln,li)=>g.fillText(ln,128,36+li*18));
      const tex=new THREE.CanvasTexture(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(0.55,0.28),new THREE.MeshStandardMaterial({map:tex,roughness:0.9}));
      m.position.set(x,y,z+0.04);scene.add(m);
    });
  }
  function markInteractiveProps(){
    // Mark some existing meshes by scanning scene for known positions is hard;
    // Instead create invisible click proxies near key props
    const proxies=[
      {x:-2.6,y:0.35,z:1.55,id:'pumpkin',tip:'🎃 Abóbora do salão'},
      {x:2.8,y:0.3,z:1.5,id:'pumpkin',tip:'🎃 Jack-o’-lantern'},
      {x:-3.8,y:0.2,z:1.45,id:'skull',tip:'💀 Caveira antiga'},
      {x:-5.2,y:4.55,z:0.05,id:'crow',tip:'🐦‍⬛ Corvo observador'},
      {x:-5.5,y:0.25,z:1.55,id:'candle',tip:'🕯 Velas acesas'},
      {x:-6.5,y:0.25,z:1.6,id:'chest',tip:'📦 Baú empoeirado'},
      {x:0,y:5.1,z:2.0,id:'spider',tip:'🕷 Aranha na teia da lâmpada'}
    ];
    proxies.forEach(p=>{
      const m=new THREE.Mesh(new THREE.SphereGeometry(0.35,8,8),new THREE.MeshBasicMaterial({visible:false}));
      m.position.set(p.x,p.y,p.z);scene.add(m);registerProp(m,p.id,p.tip);
    });
  }
  function applyNightMode(on){
    nightOn=!!on;
    scene.traverse(obj=>{
      if(obj.isPointLight && obj.color){
        if(on){obj.userData._prevInt=obj.userData._prevInt??obj.intensity;obj.intensity=Math.min(obj.intensity*1.4,2.2);}
        else if(obj.userData._prevInt!=null){obj.intensity=obj.userData._prevInt;}
      }
    });
    if(renderer)renderer.toneMappingExposure=on?0.85:1.0;
  }
  window.addEventListener('continum:night-mode',e=>applyNightMode(e.detail?.on));
  window.addEventListener('continum:sit-sofa',()=>{
    targetYaw=0.05;targetPitch=0.08;distance=8.4;
    window.ContinumGame?.notify?.('Visão do sofá 🛋');
  });
  window.addEventListener('continum:reveal-secret',()=>{
    if(window.__secretBookMesh){window.__secretBookMesh.visible=true;window.ContinumGame?.notify?.('O Grimório Sombrio apareceu na estante central.');}
  });
  window.addEventListener('continum:climate',e=>{
    const c=e.detail?.climate;
    if(c==='intense' && renderer)renderer.toneMappingExposure=1.15;
    else if(c==='focus' && renderer)renderer.toneMappingExposure=1.05;
    else if(renderer)renderer.toneMappingExposure=nightOn?0.85:1.0;
  });

window.addEventListener('continum:books-changed',e=>{if(window.__continum2DFallback)window.__continum2DFallback();else{addBooks(e.detail.books);refreshBookStatuses()}});window.addEventListener('continum:reading-progress',()=>{if(window.__continum2DFallback)window.__continum2DFallback();else refreshBookStatuses()});window.addEventListener('continum:season-changed',setSeason);window.addEventListener('continum:badges-changed',updateBadgeMedals);window.addEventListener('DOMContentLoaded',init,{once:true});
})();
