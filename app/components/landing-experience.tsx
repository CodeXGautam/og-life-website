"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import { flavours, productDetails } from "../data/flavours";

const stages = [
  { title: "Meet your new daily", copy: "Good things come to those who scroll." },
  { title: "Twist. Push. Shake.", copy: "A fresh dose, right when you need it." },
  { title: "3 grams. Zero fuss.", copy: "The creatine drops in. You bring the energy." },
  { title: "Pick your kind of good.", copy: "Five bright flavours. One very easy habit." },
];
const liquidStartScale = 0.7;
const liquidEndScale = 1.04;

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true">
      <circle cx="20" cy="20" r="16.5" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="M25.5 13.5h-7a6.5 6.5 0 1 0 6.5 6.5v-1h-5" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
      <path d="M29.5 7.5v6m-3-3h6" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2" />
    </svg>
  );
}

function paintBottleLabel(
  context: CanvasRenderingContext2D,
  flavour: (typeof flavours)[number],
  referenceImage?: HTMLImageElement,
) {
  const width = context.canvas.width;
  context.clearRect(0, 0, width, context.canvas.height);
  const cream = "#fffdf7";
  if (referenceImage?.complete && referenceImage.naturalWidth > 0) {
    context.drawImage(referenceImage, 68, 335, 252, 290, 0, 0, width, 620);
    const artwork = context.getImageData(0, 0, width, context.canvas.height);
    for (let index = 0; index < artwork.data.length; index += 4) {
      const red = artwork.data[index] / 255;
      const green = artwork.data[index + 1] / 255;
      const blue = artwork.data[index + 2] / 255;
      const maximum = Math.max(red, green, blue);
      const minimum = Math.min(red, green, blue);
      const difference = maximum - minimum;
      const saturation = maximum === 0 ? 0 : difference / maximum;
      let hue = 0;
      if (difference > 0) {
        if (maximum === red) hue = ((green - blue) / difference) % 6;
        else if (maximum === green) hue = (blue - red) / difference + 2;
        else hue = (red - green) / difference + 4;
        hue = (hue * 60 + 360) % 360;
      }
      if (hue >= 255 && hue <= 320 && saturation > 0.18) artwork.data[index + 3] = 0;
    }
    context.putImageData(artwork, 0, 0);

    context.fillStyle = cream;
    context.textAlign = "center";
    context.textBaseline = "alphabetic";
    context.font = "900 40px Arial, sans-serif";
    context.fillText(`3g CREATINE  •  ${flavour.flavour.toUpperCase()}`, width / 2, 680, width * 0.94);
    context.font = "700 31px Arial, sans-serif";
    context.fillText("1. TWIST   2. SHAKE   3. SIP", width / 2, 724, width * 0.94);
    return;
  }

  const centerX = width / 2;
  const ink = "#17131a";
  const printWidth = width * 0.94;
  const fittedText = (text: string, maxWidth: number, preferredSize: number, weight = 800) => {
    let size = preferredSize;
    context.font = `italic ${weight} ${size}px Impact, "Arial Black", Arial, sans-serif`;
    while (context.measureText(text).width > maxWidth && size > 12) {
      size -= 2;
      context.font = `italic ${weight} ${size}px Impact, "Arial Black", Arial, sans-serif`;
    }
    return size;
  };

  context.textAlign = "center";
  context.textBaseline = "alphabetic";
  context.lineJoin = "round";
  context.lineWidth = 28;
  context.strokeStyle = ink;
  context.fillStyle = cream;
  context.shadowColor = "rgba(17, 10, 23, 0.4)";
  context.shadowBlur = 9;
  context.shadowOffsetY = 5;
  context.font = `italic 1000 ${fittedText("SIP", printWidth * 0.9, 370, 1000)}px Impact, "Arial Black", Arial, sans-serif`;
  context.strokeText("SIP", centerX, 270);
  context.fillText("SIP", centerX, 270);
  context.font = `italic 1000 ${fittedText("CRE", printWidth * 0.9, 355, 1000)}px Impact, "Arial Black", Arial, sans-serif`;
  context.strokeText("CRE", centerX, 510);
  context.fillText("CRE", centerX, 510);
  context.shadowColor = "transparent";
  context.shadowBlur = 0;
  context.shadowOffsetY = 0;

  context.save();
  context.strokeStyle = ink;
  context.lineWidth = 12;
  context.lineCap = "round";
  [
    [385, 490, 373, 552],
    [582, 497, 591, 570],
    [671, 492, 660, 542],
  ].forEach(([startX, startY, endX, endY]) => {
    context.beginPath();
    context.moveTo(startX, startY);
    context.quadraticCurveTo(startX + 5, (startY + endY) / 2, endX, endY);
    context.stroke();
  });
  context.restore();

  context.fillStyle = flavour.accent;
  context.font = "900 74px Arial, sans-serif";
  context.fillText("ϟ", 885, 235);
  context.fillText("ϟ", 146, 420);
  context.strokeStyle = cream;
  context.lineWidth = 14;
  context.beginPath();
  context.moveTo(220, 585);
  context.quadraticCurveTo(centerX, 525, 804, 585);
  context.stroke();

  for (let index = 0; index < 42; index += 1) {
    const x = 56 + Math.random() * (width - 112);
    const y = 110 + Math.random() * 480;
    context.fillStyle = index % 3 === 0 ? "rgba(20, 13, 23, 0.58)" : "rgba(255, 253, 247, 0.7)";
    context.beginPath();
    context.ellipse(x, y, 1 + Math.random() * 3, 1 + Math.random() * 5, 0, 0, Math.PI * 2);
    context.fill();
  }

  context.fillStyle = cream;
  context.font = "900 40px Arial, sans-serif";
  context.fillText(`3g CREATINE  •  ${flavour.flavour.toUpperCase()}`, centerX, 670, printWidth);
  context.font = "700 31px Arial, sans-serif";
  context.fillText("1. TWIST   2. SHAKE   3. SIP", centerX, 716, printWidth);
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
    labelImage: HTMLImageElement;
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
      color: "#ffffff",
      roughness: 0.055,
      metalness: 0,
      transparent: true,
      opacity: 0.07,
      depthWrite: false,
      side: THREE.DoubleSide,
      clearcoat: 1,
      clearcoatRoughness: 0.015,
    });
    const bottleProfile = new THREE.SplineCurve([
      new THREE.Vector2(0, -2.05),
      new THREE.Vector2(0.36, -2.05),
      new THREE.Vector2(0.56, -2.02),
      new THREE.Vector2(0.59, -1.98),
      new THREE.Vector2(0.7, -1.94),
      new THREE.Vector2(0.79, -1.83),
      new THREE.Vector2(0.83, -1.68),
      new THREE.Vector2(0.83, 0.56),
      new THREE.Vector2(0.82, 0.82),
      new THREE.Vector2(0.78, 1.04),
      new THREE.Vector2(0.7, 1.25),
      new THREE.Vector2(0.56, 1.44),
      new THREE.Vector2(0.43, 1.59),
      new THREE.Vector2(0.4, 1.71),
      new THREE.Vector2(0.4, 1.85),
      new THREE.Vector2(0.38, 1.91),
      new THREE.Vector2(0, 1.91),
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
    const neckRing = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.027, 12, 56), hardwareMaterial);
    neckRing.rotation.x = Math.PI / 2;
    neckRing.position.y = 1.81;
    bottle.add(neckRing);
    const footRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.61, 0.018, 8, 64),
      new THREE.MeshStandardMaterial({ color: "#d8c5df", roughness: 0.2, metalness: 0.08 }),
    );
    footRing.rotation.x = Math.PI / 2;
    footRing.position.y = -1.94;
    bottle.add(footRing);

    const liquidMaterial = new THREE.MeshPhysicalMaterial({
      color: "#3d0d4c",
      roughness: 0.11,
      metalness: 0,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      clearcoat: 1,
      clearcoatRoughness: 0.045,
    });
    const liquidShape = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.5, 0),
        new THREE.Vector2(0.67, 0.08),
        new THREE.Vector2(0.76, 0.2),
        new THREE.Vector2(0.77, 2.42),
        new THREE.Vector2(0.75, 2.67),
        new THREE.Vector2(0.67, 2.9),
        new THREE.Vector2(0.52, 3.08),
        new THREE.Vector2(0.36, 3.2),
        new THREE.Vector2(0, 3.2),
      ],
      96,
    );
    const liquid = new THREE.Mesh(liquidShape, liquidMaterial);
    liquid.position.set(0, -1.96, 0);
    liquid.scale.y = liquidStartScale;
    bottle.add(liquid);

    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 1024;
    labelCanvas.height = 760;
    const labelContext = labelCanvas.getContext("2d", { willReadFrequently: true });
    if (!labelContext) throw new Error("Unable to create the bottle imprint canvas.");
    const labelImage = document.createElement("img");
    paintBottleLabel(labelContext, flavours[0]);
    const labelTexture = new THREE.CanvasTexture(labelCanvas);
    labelTexture.colorSpace = THREE.SRGBColorSpace;
    labelTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    const label = new THREE.Mesh(
      new THREE.CylinderGeometry(0.827, 0.826, 1.95, 96, 1, true, -0.95, 1.9),
      new THREE.MeshBasicMaterial({
        map: labelTexture,
        transparent: true,
        alphaTest: 0.01,
        depthWrite: false,
        side: THREE.DoubleSide,
        toneMapped: false,
      }),
    );
    label.position.y = -0.25;
    label.renderOrder = 3;
    bottle.add(label);

    const dropletGeometry = new THREE.SphereGeometry(1, 10, 8);
    const dropletMaterial = new THREE.MeshPhysicalMaterial({
      color: "#ffffff",
      roughness: 0.04,
      transparent: true,
      opacity: 0.58,
      depthWrite: false,
      clearcoat: 1,
      clearcoatRoughness: 0.02,
    });
    for (let index = 0; index < 104; index += 1) {
      const y = -1.58 + Math.random() * 2.86;
      const angle = (Math.random() - 0.5) * 2.5;
      const acrossLabel = y > -1.48 && y < 0.38 && Math.abs(angle) < 0.78;
      if (acrossLabel) continue;

      const radius = y < 0.56 ? 0.83 : Math.max(0.35, 0.83 - (y - 0.56) * 0.42);
      const size = 0.004 + Math.random() * 0.012;
      const droplet = new THREE.Mesh(dropletGeometry, dropletMaterial);
      droplet.scale.set(size * 0.8, size * 1.25, size * 0.45);
      droplet.position.set(
        Math.sin(angle) * radius,
        y,
        Math.cos(angle) * radius + size * 0.4,
      );
      bottle.add(droplet);
    }

    const cap = new THREE.Group();
    const capMaterial = new THREE.MeshPhysicalMaterial({
      color: "#f3f4f3",
      roughness: 0.12,
      metalness: 0.04,
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
    });
    const capProfile = new THREE.SplineCurve([
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.4, 0),
      new THREE.Vector2(0.44, 0.06),
      new THREE.Vector2(0.44, 0.36),
      new THREE.Vector2(0.42, 0.52),
      new THREE.Vector2(0.37, 0.65),
      new THREE.Vector2(0.25, 0.7),
      new THREE.Vector2(0, 0.7),
    ]);
    cap.add(new THREE.Mesh(new THREE.LatheGeometry(capProfile.getPoints(48), 64), capMaterial));

    const capBandMaterial = new THREE.MeshStandardMaterial({ color: "#f3f3ef", roughness: 0.28 });
    const capBand = new THREE.Mesh(new THREE.CylinderGeometry(0.452, 0.452, 0.19, 64), capBandMaterial);
    capBand.position.y = 0.16;
    cap.add(capBand);
    const capRim = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.018, 8, 64),
      new THREE.MeshStandardMaterial({ color: "#ffffff", roughness: 0.18 }),
    );
    capRim.rotation.x = Math.PI / 2;
    capRim.position.y = 0.26;
    cap.add(capRim);
    const capButton = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.26, 0.29, 48),
      new THREE.MeshPhysicalMaterial({ color: "#777b83", roughness: 0.18, metalness: 0.12, clearcoat: 1 }),
    );
    capButton.position.y = 0.45;
    cap.add(capButton);

    const capTextCanvas = document.createElement("canvas");
    capTextCanvas.width = 512;
    capTextCanvas.height = 96;
    const capTextContext = capTextCanvas.getContext("2d");
    if (!capTextContext) throw new Error("Unable to create the dispenser-cap imprint.");
    capTextContext.fillStyle = "#25252a";
    capTextContext.font = "700 48px Arial, sans-serif";
    capTextContext.textAlign = "left";
    capTextContext.textBaseline = "middle";
    capTextContext.font = "700 56px Arial, sans-serif";
    capTextContext.fillText("TWIST", 18, 49);
    capTextContext.textAlign = "right";
    capTextContext.fillText("SHAKE", 494, 49);
    capTextContext.strokeStyle = "#25252a";
    capTextContext.lineWidth = 5;
    capTextContext.beginPath();
    capTextContext.arc(256, 49, 18, 0.45, Math.PI * 1.8);
    capTextContext.stroke();
    capTextContext.beginPath();
    capTextContext.moveTo(270, 29);
    capTextContext.lineTo(279, 29);
    capTextContext.lineTo(275, 38);
    capTextContext.closePath();
    capTextContext.fillStyle = "#25252a";
    capTextContext.fill();
    const capTextTexture = new THREE.CanvasTexture(capTextCanvas);
    capTextTexture.colorSpace = THREE.SRGBColorSpace;
    const capText = new THREE.Mesh(
      new THREE.CylinderGeometry(0.456, 0.456, 0.12, 64, 1, true, -0.75, 1.5),
      new THREE.MeshBasicMaterial({
        map: capTextTexture,
        transparent: true,
        depthTest: false,
        toneMapped: false,
        side: THREE.DoubleSide,
      }),
    );
    capText.position.y = 0.16;
    capText.renderOrder = 4;
    cap.add(capText);

    cap.position.set(0, 1.82, 0);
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
    powder.position.set(0, 1.55, 0.04);
    powder.visible = false;
    bottle.add(powder);

    sceneObjects.current = {
      liquid,
      liquidMaterial,
      cap,
      capMaterial,
      powder,
      bottle,
      labelContext,
      labelTexture,
      labelImage,
    };
    labelImage.onload = () => {
      const objects = sceneObjects.current;
      if (!objects) return;
      paintBottleLabel(objects.labelContext, selectedFlavourRef.current, labelImage);
      objects.labelTexture.needsUpdate = true;
    };
    labelImage.onerror = () => {
      console.error("Unable to load the SIP-CRE reference label image.");
    };
    labelImage.src = "/sip-cre.png";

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
        scrub: window.matchMedia("(max-width: 600px)").matches
          ? 0.2
          : window.matchMedia("(max-width: 900px)").matches
            ? 0.45
            : 0.8,
        onUpdate: (self) => {
          const nextStage = Math.min(stages.length - 1, Math.floor(self.progress * stages.length));
          setStageIndex((current) => (current === nextStage ? current : nextStage));
          const fillAmount = THREE.MathUtils.clamp(
            (liquid.scale.y - liquidStartScale) / (liquidEndScale - liquidStartScale),
            0,
            1,
          );
          liquidMaterial.color
            .set("#3d0d4c")
            .lerp(selectedFlavourColorRef.current.clone().multiplyScalar(0.35), fillAmount);
        },
      },
    });
    timeline
      .fromTo(bottle.position, { y: -0.22 }, { y: 0.02, duration: 0.8, ease: "power2.out" }, 0)
      .fromTo(bottle.rotation, { y: -0.22 }, { y: 0.08, duration: 1.4, ease: "power1.inOut" }, 0)
      .to(cap.position, { y: 2.55, x: 0.28, duration: 1, ease: "back.inOut(1.3)" }, 1)
      .to(cap.rotation, { y: 0.62, duration: 1, ease: "back.inOut(1.3)" }, 1)
      .set(powder, { visible: true }, 1.5)
      .fromTo(powder.position, { y: 1.12 }, { y: -0.5, duration: 1.15, ease: "power2.in" }, 1.5)
      .to(powder.rotation, { y: 2.1, x: 0.7, duration: 1.15, ease: "none" }, 1.5)
      .to(liquid.scale, { y: liquidEndScale, duration: 1.25, ease: "power2.out" }, 2.65)
      .to(bottle.rotation, { z: -0.13, duration: 0.9, ease: "power1.inOut" }, 2.65)
      .to(bottle.rotation, { y: -0.09, duration: 0.8, ease: "power1.inOut" }, 3.2)
      .to(bottle.scale, { x: 1.08, y: 1.08, z: 1.08, duration: 0.8, ease: "power2.inOut" }, 3.2);

    let frame = 0;
    const render = () => {
      frame = requestAnimationFrame(render);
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
    paintBottleLabel(objects.labelContext, selectedFlavour, objects.labelImage);
    objects.labelTexture.needsUpdate = true;
    const fillAmount = THREE.MathUtils.clamp(
      (objects.liquid.scale.y - liquidStartScale) / (liquidEndScale - liquidStartScale),
      0,
      1,
    );
    objects.liquidMaterial.color
      .set("#3d0d4c")
      .lerp(selectedFlavourColorRef.current.clone().multiplyScalar(0.35), fillAmount);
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
            <span className="stage-note stage-note-top">3G CREATINE<br />IN EVERY BOTTLE</span>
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
            { number: "02", title: "PUSH", description: "Press the cap to drop in your daily 3g of creatine monohydrate.", symbol: "↓" },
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
            <h2>WHAT&apos;S<br />IN YOUR<br /><em>SIP-CRE?</em></h2>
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
