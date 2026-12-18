"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { flavours, productDetails } from "../data/flavours";

const stages = [
  { title: "Meet your new daily", copy: "Good things come to those who scroll." },
  { title: "Twist. Push. Shake.", copy: "A fresh dose, right when you need it." },
  { title: "5 grams. Zero fuss.", copy: "The creatine drops in. You bring the energy." },
  { title: "Pick your kind of good.", copy: "Five bright flavours. One very easy habit." },
];

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16.5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M25.5 13.5h-7a6.5 6.5 0 1 0 6.5 6.5v-1h-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <path d="M29.5 7.5v6m-3-3h6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function paintBottleLabel(context: CanvasRenderingContext2D, flavour: (typeof flavours)[number]) {
  const width = context.canvas.width;
  context.clearRect(0, 0, width, context.canvas.height);
  const centerX = width / 2;
  const ink = "#40513d";
  const cream = "#fff9ec";
  const printWidth = width * 0.94;
  const fittedText = (text: string, maxWidth: number, preferredSize: number, weight = 800) => {
    let size = preferredSize;
    context.font = `${weight} ${size}px Arial`;
    while (context.measureText(text).width > maxWidth && size > 12) {
      size -= 2;
      context.font = `${weight} ${size}px Arial`;
    }
    return size;
  };

  context.save();
  context.translate(centerX, 55);
  context.lineWidth = 6;
  context.strokeStyle = flavour.accent;
  context.beginPath();
  context.arc(0, 0, 31, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = cream;
  context.font = "900 33px Arial";
  context.textAlign = "center";
  context.textBaseline = "middle";
  context.fillText("OG", 0, 1);
  context.restore();

  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.save();
  context.shadowColor = "rgba(36, 44, 35, 0.18)";
  context.shadowBlur = 5;
  context.shadowOffsetY = 3;
  context.lineJoin = "round";
  context.lineWidth = 7;
  context.strokeStyle = ink;
  context.fillStyle = cream;
  context.font = `900 ${fittedText("UPSHIFT", printWidth, 132, 900)}px Arial`;
  context.strokeText("UPSHIFT", centerX, 185, printWidth);
  context.fillText("UPSHIFT", centerX, 185, printWidth);
  context.restore();

  context.fillStyle = ink;
  context.font = `900 ${fittedText(flavour.flavour.toUpperCase(), printWidth * 0.9, 40, 900)}px Arial`;
  context.fillText(flavour.flavour.toUpperCase(), centerX, 235, printWidth * 0.9);

  context.strokeStyle = flavour.accent;
  context.lineWidth = 4;
  context.beginPath();
  context.moveTo(centerX - printWidth * 0.43, 258);
  context.quadraticCurveTo(centerX, 274, centerX + printWidth * 0.43, 258);
  context.stroke();

  context.fillStyle = cream;
  context.font = "900 25px Arial";
  context.fillText("5G CREATINE  /  DAILY DRINK", centerX, 314);
  context.font = "700 18px Arial";
  context.fillText("TWIST  ·  PRESS  ·  SHAKE", centerX, 345);

  context.fillStyle = ink;
  context.font = "800 14px Arial";
  context.fillText("INGREDIENTS (DEVELOPMENT DRAFT)", centerX, 418, printWidth);
  context.font = "500 11px Arial";
  productDetails.labelIngredientLines.forEach((line, index) => {
    context.fillText(line, centerX, 438 + index * 17, printWidth);
  });
  context.font = "700 11px Arial";
  const nutrition = productDetails.nutrition.map((item) => `${item.name.toUpperCase()}: ${item.value}`).join(" · ");
  context.fillText(nutrition, centerX, 478, printWidth);
  context.fillText(productDetails.fssaiLicense, centerX, 496, printWidth);
  context.fillStyle = ink;
  context.font = "900 11px Arial";
  context.fillText("MOCKUP · NOT FOR SALE", centerX, 515, printWidth);
}

export function LandingExperience() {
  const experienceRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const selectedFlavourRef = useRef(flavours[0]);
  const selectedFlavourColorRef = useRef(new THREE.Color(flavours[0].colour));
  const sceneObjects = useRef<{
    liquid: THREE.Mesh;
    liquidMaterial: THREE.MeshPhysicalMaterial;
    cap: THREE.Group;
    capMaterial: THREE.MeshPhysicalMaterial;
    powder: THREE.Group;
    bottle: THREE.Group;
    labelContext: CanvasRenderingContext2D;
    labelTexture: THREE.CanvasTexture;
  } | null>(null);
  const [selectedFlavour, setSelectedFlavour] = useState(flavours[0]);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const experience = experienceRef.current;
    if (!canvas || !experience) return;

    gsap.registerPlugin(ScrollTrigger);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 0.15, 8.8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.28;

    scene.add(new THREE.HemisphereLight("#ffffff", "#7d8060", 2.1));
    const keyLight = new THREE.DirectionalLight("#fff5d8", 4.5);
    keyLight.position.set(-3.5, 5, 6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight("#b7c8ff", 22, 14);
    rimLight.position.set(3.2, 1.5, -2.5);
    scene.add(rimLight);

    const bottle = new THREE.Group();
    scene.add(bottle);
    const bottleMaterial = new THREE.MeshPhysicalMaterial({
      color: "#fff8e9",
      roughness: 0.09,
      metalness: 0,
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: THREE.DoubleSide,
      clearcoat: 1,
      clearcoatRoughness: 0.035,
    });
    const bottleProfile = new THREE.SplineCurve([
      new THREE.Vector2(0, -1.72),
      new THREE.Vector2(0.48, -1.72),
      new THREE.Vector2(0.68, -1.67),
      new THREE.Vector2(0.79, -1.53),
      new THREE.Vector2(0.82, -1.34),
      new THREE.Vector2(0.82, -0.58),
      new THREE.Vector2(0.8, -0.2),
      new THREE.Vector2(0.75, 0.08),
      new THREE.Vector2(0.66, 0.34),
      new THREE.Vector2(0.5, 0.56),
      new THREE.Vector2(0.34, 0.71),
      new THREE.Vector2(0.3, 0.84),
      new THREE.Vector2(0.3, 1.22),
      new THREE.Vector2(0.28, 1.28),
      new THREE.Vector2(0, 1.28),
    ]);
    const bottleShape = new THREE.LatheGeometry(bottleProfile.getPoints(80), 96, -Math.PI, Math.PI * 2);
    const bottleBody = new THREE.Mesh(bottleShape, bottleMaterial);
    bottleBody.castShadow = true;
    bottle.add(bottleBody);

    const hardwareMaterial = new THREE.MeshStandardMaterial({
      color: "#dedbd4",
      roughness: 0.26,
      metalness: 0.42,
    });
    const neckRing = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.027, 12, 56), hardwareMaterial);
    neckRing.rotation.x = Math.PI / 2;
    neckRing.position.y = 1.2;
    bottle.add(neckRing);
    const baseRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.69, 0.025, 8, 64),
      new THREE.MeshStandardMaterial({ color: "#fff9e9", roughness: 0.14, metalness: 0.12 }),
    );
    baseRing.rotation.x = Math.PI / 2;
    baseRing.position.y = -1.58;
    bottle.add(baseRing);

    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: "#f6ead3",
      roughness: 0.19,
      metalness: 0,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      clearcoat: 0.7,
      clearcoatRoughness: 0.14,
    });
    const liquidShape = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.62, 0),
        new THREE.Vector2(0.72, 0.08),
        new THREE.Vector2(0.75, 0.2),
        new THREE.Vector2(0.75, 1.35),
        new THREE.Vector2(0.72, 1.68),
        new THREE.Vector2(0.64, 1.91),
        new THREE.Vector2(0.45, 2.12),
        new THREE.Vector2(0, 2.12),
      ],
      96,
    );
    const liquid = new THREE.Mesh(liquidShape, liquidMaterial);
    liquid.position.set(0, -1.62, 0);
    liquid.scale.y = 0.015;
    bottle.add(liquid);

    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 1024;
    labelCanvas.height = 540;
    const labelContext = labelCanvas.getContext("2d");
    if (!labelContext) throw new Error("Unable to create the bottle imprint canvas.");
    paintBottleLabel(labelContext, flavours[0]);
    const labelTexture = new THREE.CanvasTexture(labelCanvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;
    labelTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const label = new THREE.Mesh(
      new THREE.CylinderGeometry(0.825, 0.822, 0.92, 96, 1, true, -1.05, 2.1),
      new THREE.MeshBasicMaterial({
        map: labelTexture,
        transparent: true,
        alphaTest: 0.01,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    label.position.y = -0.62;
    label.renderOrder = 3;
    bottle.add(label);

    const cap = new THREE.Group();
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: "#c5c2bc",
      roughness: 0.2,
      metalness: 0.82,
      clearcoat: 1,
    });
    const capBase = new THREE.Mesh(new THREE.CylinderGeometry(0.315, 0.315, 0.25, 64), capMaterial);
    cap.add(capBase);
    const capTop = new THREE.Mesh(new THREE.CylinderGeometry(0.317, 0.315, 0.045, 64), capMaterial);
    capTop.position.y = 0.145;
    cap.add(capTop);
    const capBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.316, 0.013, 8, 64),
      new THREE.MeshStandardMaterial({ color: "#f8f6ef", roughness: 0.18, metalness: 0.78 }),
    );
    capBand.rotation.x = Math.PI / 2;
    capBand.position.y = -0.1;
    cap.add(capBand);
    for (let index = 0; index < 36; index += 1) {
      const angle = (index / 36) * Math.PI * 2;
      const rib = new THREE.Mesh(
        new THREE.BoxGeometry(0.006, 0.15, 0.006),
        new THREE.MeshStandardMaterial({ color: "#f7f5ef", roughness: 0.18, metalness: 0.76 }),
      );
      rib.position.set(Math.cos(angle) * 0.315, -0.005, Math.sin(angle) * 0.315);
      cap.add(rib);
    }
    cap.position.set(0, 1.405, 0);
    bottle.add(cap);

    const powder = new THREE.Group();
    const powderMaterial = new THREE.MeshStandardMaterial({
      color: "#fff5d4",
      roughness: 0.82,
      metalness: 0,
    });
    for (let index = 0; index < 38; index += 1) {
      const grain = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.025 + Math.random() * 0.018, 1),
        powderMaterial,
      );
      grain.position.set((Math.random() - 0.5) * 0.27, Math.random() * 0.65, (Math.random() - 0.5) * 0.18);
      powder.add(grain);
    }
    powder.position.set(0, 0.98, 0.04);
    powder.visible = false;
    bottle.add(powder);

    const halo = new THREE.Mesh(
      new THREE.TorusGeometry(1.16, 0.012, 8, 120),
      new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.54 }),
    );
    halo.rotation.x = Math.PI / 2.5;
    halo.position.set(0, -0.1, -0.8);
    scene.add(halo);

    sceneObjects.current = {
      liquid,
      liquidMaterial,
      cap,
      capMaterial,
      powder,
      bottle,
      labelContext,
      labelTexture,
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 600 ? 10 : 8.8;
      camera.updateProjectionMatrix();
    };
    resize();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: experience,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.1,
        onUpdate: (self) => {
          const nextStage = Math.min(stages.length - 1, Math.floor(self.progress * stages.length));
          setStageIndex((current) => (current === nextStage ? current : nextStage));
          const fillAmount = THREE.MathUtils.clamp((liquid.scale.y - 0.015) / 0.965, 0, 1);
          liquidMaterial.color.set("#f6ead3").lerp(selectedFlavourColorRef.current, fillAmount);
        },
      },
    });
    timeline
      .fromTo(bottle.position, { y: -0.22 }, { y: 0.02, duration: 0.8, ease: "power2.out" }, 0)
      .fromTo(bottle.rotation, { y: -0.22 }, { y: 0.08, duration: 1.4, ease: "power1.inOut" }, 0)
      .to(cap.position, { y: 2.14, x: 0.28, duration: 1, ease: "back.inOut(1.3)" }, 1)
      .to(cap.rotation, { y: 0.62, duration: 1, ease: "back.inOut(1.3)" }, 1)
      .set(powder, { visible: true }, 1.5)
      .fromTo(powder.position, { y: 1.12 }, { y: -0.5, duration: 1.15, ease: "power2.in" }, 1.5)
      .to(powder.rotation, { y: 2.1, x: 0.7, duration: 1.15, ease: "none" }, 1.5)
      .to(liquid.scale, { y: 0.98, duration: 1.25, ease: "power2.out" }, 2.65)
      .to(bottle.rotation, { z: -0.13, duration: 0.9, ease: "power1.inOut" }, 2.65)
      .to(bottle.rotation, { y: -0.09, duration: 0.8, ease: "power1.inOut" }, 3.2)
      .to(bottle.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.8, ease: "power2.inOut" }, 3.2);

    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);
      bottle.rotation.y += 0.0007;
      halo.rotation.z += 0.0008;
      renderer.render(scene, camera);
    };
    render();

    return () => {
      cancelAnimationFrame(frame);
      timeline.scrollTrigger?.kill();
      timeline.kill();
      resizeObserver.disconnect();
      renderer.dispose();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => {
            if (material instanceof THREE.Material) {
              if ("map" in material && material.map instanceof THREE.Texture) material.map.dispose();
              material.dispose();
            }
          });
        }
      });
      sceneObjects.current = null;
    };
  }, []);

  useEffect(() => {
    selectedFlavourRef.current = selectedFlavour;
    selectedFlavourColorRef.current.set(selectedFlavour.colour);
    const objects = sceneObjects.current;
    if (!objects) return;
    paintBottleLabel(objects.labelContext, selectedFlavour);
    objects.labelTexture.needsUpdate = true;
    const fillAmount = THREE.MathUtils.clamp((objects.liquid.scale.y - 0.015) / 0.965, 0, 1);
    objects.liquidMaterial.color
      .set("#f6ead3")
      .lerp(selectedFlavourColorRef.current, fillAmount);
    gsap.to(objects.capMaterial.color, { r: 0.77, g: 0.76, b: 0.73, duration: 0.65, ease: "power2.out" });
  }, [selectedFlavour]);

  const currentStage = stages[stageIndex];

  return (
    <main className="site-shell" style={{ "--flavour-color": selectedFlavour.colour } as React.CSSProperties}>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="OGLIFE home"><BrandMark />OGLIFE</a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#product">THE DRINK</a>
          <a href="#ritual">THE RITUAL</a>
          <a href="#ingredients">WHAT&apos;S INSIDE</a>
        </nav>
        <a className="header-cta" href="#flavours">FIND YOUR FLAVOUR <span>↗</span></a>
      </header>

      <section className="experience" id="top" ref={experienceRef} aria-label="OGLIFE creatine drink">
        <div className="experience-sticky">
          <div className="sunburst" aria-hidden="true" />
          <div className="experience-topline">
            <span>YOUR DAILY DOSE, REIMAGINED</span>
            <span>01 — 04 / THE GOOD STUFF</span>
          </div>
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> CREATINE, WITH A TWIST</p>
            <h1>GOOD<br />ENERGY<br /><em>ONLY.</em></h1>
            <p className="hero-description">
              {stageIndex === 0 ? (
                "Your everyday creatine, shaken up into something you’ll actually look forward to."
              ) : (
                <>
                  <strong>{currentStage.title}</strong><br />
                  {currentStage.copy}
                </>
              )}
            </p>
            <a className="text-link" href="#product">MEET THE DRINK <span>↓</span></a>
          </div>

          <div className="bottle-stage" aria-hidden="true">
            <canvas ref={canvasRef} className="bottle-canvas" />
            <span className="stage-note stage-note-top">5G CREATINE<br />IN EVERY BOTTLE</span>
            <span className="stage-note stage-note-bottom">TWIST. PUSH. SHAKE.</span>
            <span className="orbit orbit-one" />
            <span className="orbit orbit-two" />
          </div>

          <div className="flavour-picker" id="flavours">
            <span className="picker-label">PICK YOUR MOOD</span>
            <div className="flavour-swatches" role="group" aria-label="Choose a flavour">
              {flavours.map((flavour) => (
                <button
                  className={`flavour-swatch${selectedFlavour.id === flavour.id ? " is-selected" : ""}`}
                  key={flavour.id}
                  type="button"
                  style={{ "--swatch-color": flavour.colour } as React.CSSProperties}
                  onClick={() => setSelectedFlavour(flavour)}
                  aria-label={`Select ${flavour.flavour}`}
                  aria-pressed={selectedFlavour.id === flavour.id}
                >
                  <span />
                </button>
              ))}
            </div>
            <p className="selected-flavour">{selectedFlavour.flavour}<span> ↗</span></p>
            <p className="flavour-hint">Scroll to mix things up</p>
          </div>

          <div className="scroll-cue">
            <span>KEEP THE GOOD GOING</span>
            <span className="scroll-line" />
          </div>
          <div className="stage-progress" aria-hidden="true">
            {stages.map((stage, index) => (
              <span className={index <= stageIndex ? "is-active" : ""} key={stage.title} />
            ))}
          </div>
        </div>
      </section>

      <section className="product-intro content-section" id="product">
        <div className="section-kicker"><span>01</span> / THE DRINK</div>
        <div className="intro-layout">
          <h2>SUPPLEMENT<br />SIP. <em>REPEAT.</em></h2>
          <div className="intro-copy">
            <p className="flavour-badge">{selectedFlavour.badge}</p>
            <h3>{selectedFlavour.productName}<br /><span>{selectedFlavour.flavour}</span></h3>
            <p>{selectedFlavour.description}</p>
            <p className="tasting-notes">{selectedFlavour.tastingNotes}</p>
            <a href="#ritual" className="button-dark">GET TO KNOW OGLIFE <span>↗</span></a>
          </div>
        </div>
        <div className="big-type" aria-hidden="true">GOOD STUFF. EVERY DAY.</div>
      </section>

      <section className="ritual-section content-section" id="ritual">
        <div className="section-kicker"><span>02</span> / THE RITUAL</div>
        <div className="ritual-heading">
          <h2>THREE STEPS.<br /><em>ONE LESS THING</em><br />TO THINK ABOUT.</h2>
          <p>Creatine shouldn’t feel like homework. We made your daily dose ridiculously easy.</p>
        </div>
        <div className="steps-grid">
          {[
            { number: "01", title: "TWIST", description: "Fresh powder lives in the cap. No clumps, no mess, no shaker bottle graveyard.", symbol: "↻" },
            { number: "02", title: "PUSH", description: "Press the cap to drop in your daily 5g of creatine monohydrate.", symbol: "↓" },
            { number: "03", title: "SHAKE", description: "Give it a shake. Get on with being the most you version of you.", symbol: "✳" },
          ].map((step) => (
            <article className="step-card" key={step.number}>
              <div className="step-card-top"><span>{step.number} / 03</span><span>{step.symbol}</span></div>
              <div className="step-illustration" aria-hidden="true"><span>{step.symbol}</span></div>
              <h3>{step.title}<span>.</span></h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="ingredients-section content-section" id="ingredients">
        <div className="section-kicker"><span>03</span> / WHAT&apos;S INSIDE</div>
        <div className="ingredients-layout">
          <div>
            <p className="eyebrow"><span className="eyebrow-dot" /> SMALL LIST. BIG FEELING.</p>
            <h2>WHAT&apos;S<br />IN YOUR<br /><em>UPSHIFT?</em></h2>
            <p className="ingredients-copy">A first look at the thinking behind the drink. The ingredient and nutrition details here are placeholders while the final formula is in development.</p>
          </div>
          <div className="ingredient-list">
            <div className="formula-status">{productDetails.formulaStatus}</div>
            {productDetails.ingredients.map((ingredient, index) => (
              <article key={ingredient.name}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{ingredient.name}</h3>
                  <p>{ingredient.description}</p>
                </div>
                <b>{ingredient.amount}</b>
              </article>
            ))}
            <div className="nutrition-panel">
              <div className="nutrition-heading">
                <h3>Nutrition facts</h3>
                <span>PER {productDetails.servingSize.toUpperCase()}</span>
              </div>
              {productDetails.nutrition.map((item) => (
                <div className="nutrition-row" key={item.name}>
                  <span>{item.name}</span><b>{item.value}</b>
                </div>
              ))}
            </div>
            <p className="disclaimer">Everything in this section is dummy development copy—not a final ingredient list, nutrition panel, or product claim. Replace with approved product information before launch.</p>
          </div>
        </div>
      </section>

      <section className="last-call">
        <div className="last-call-star" aria-hidden="true">✳</div>
        <p>MAKE ROOM FOR</p>
        <h2>A LITTLE<br /><em>MORE YOU.</em></h2>
        <a href="#top" className="button-light">MEET YOUR OGLIFE <span>↑</span></a>
        <span className="last-call-foot">GOOD ENERGY, BOTTLED. © OGLIFE</span>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#top" aria-label="OGLIFE home"><BrandMark />OGLIFE</a>
        <span>BETTER HABITS LOOK GOOD ON YOU.</span>
        <a href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
