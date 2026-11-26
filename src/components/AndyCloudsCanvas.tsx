"use client";

import React, { useEffect, useRef, useState } from "react";
import { playPopSound as triggerPopSound } from "@/lib/soundFx";

export default function AndyCloudsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const playPopSound = (isSuper = false) => {
    if (!soundEnabled) return;
    triggerPopSound(isSuper);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Track scroll velocity for Wind Burst effect
    let currentScrollY = window.scrollY;
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let targetScrollVelocity = 0;

    const handleScroll = () => {
      const sy = window.scrollY;
      const delta = sy - lastScrollY;
      lastScrollY = sy;
      currentScrollY = sy;
      targetScrollVelocity += delta * 0.45;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Track mouse for Air Current Wave
    let mouseX = -9999;
    let mouseY = -9999;
    let isMouseActive = false;

    const handleMouseMoveGlobal = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      isMouseActive = true;
    };
    window.addEventListener("mousemove", handleMouseMoveGlobal);

    // Twinkling stars in Pizza Planet deep night sky (lower page)
    const backgroundStars: { x: number; y: number; r: number; alpha: number; speed: number }[] = [];
    for (let i = 0; i < 45; i++) {
      backgroundStars.push({
        x: Math.random(),
        y: Math.random(),
        r: 1 + Math.random() * 2,
        alpha: Math.random(),
        speed: 0.02 + Math.random() * 0.03,
      });
    }

    // Buzz Lightyear Space Ranger Flier (with Animated Jetpack Fire & Sparks)
    const buzzImg = new Image();
    buzzImg.src = "/images/facts-about-buzz-lightyear-share-removebg-preview.png";
    let buzzImgLoaded = false;
    buzzImg.onload = () => {
      buzzImgLoaded = true;
    };

    class BuzzFlameParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      color: string;

      constructor(x: number, y: number, isBoosting = false) {
        this.x = x;
        this.y = y;
        const speedMultiplier = isBoosting ? 2.5 : 1.3;
        this.vx = -(2.5 + Math.random() * 3.2) * speedMultiplier;
        this.vy = (Math.random() - 0.5) * 2;
        this.radius = (isBoosting ? 4 : 2.5) + Math.random() * 3.5;
        this.alpha = 1;
        const colors = isBoosting
          ? ["#00E5FF", "#76FF03", "#FFF176", "#FF5722"]
          : ["#FF1744", "#FF5722", "#FF9100", "#FFEA00", "#FFFFFF"];
        this.color = colors[Math.floor(Math.random() * colors.length)];
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.alpha -= 0.045;
        this.radius = Math.max(0, this.radius - 0.08);
      }

      draw(c: CanvasRenderingContext2D) {
        if (this.alpha <= 0) return;
        c.save();
        c.globalAlpha = Math.max(0, this.alpha);
        c.fillStyle = this.color;
        c.shadowColor = this.color;
        c.shadowBlur = 6;
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    const flameParticles: BuzzFlameParticle[] = [];

    class BuzzLightyearFlier {
      x: number;
      y: number;
      speed: number;
      baseSpeed: number;
      active: boolean;
      timer: number;
      angle: number;
      width: number;
      height: number;
      isBoosting: boolean;
      boostTimer: number;
      wingLightBlink: number;

      constructor() {
        this.x = -160;
        this.y = 120;
        this.baseSpeed = 3.6;
        this.speed = this.baseSpeed;
        this.active = false;
        this.timer = 70; // launch soon after load
        this.angle = -0.15;
        this.width = 138;
        this.height = 98; // ~1.41 aspect ratio matching 525x371
        this.isBoosting = false;
        this.boostTimer = 0;
        this.wingLightBlink = 0;
      }

      boost() {
        if (this.isBoosting) return;
        this.isBoosting = true;
        this.boostTimer = 80; // ~1.3s boost
        this.speed = this.baseSpeed * 2.3;
      }

      update() {
        if (!this.active) {
          this.timer--;
          if (this.timer <= 0) {
            this.active = true;
            this.x = -160;
            this.y = 100 + Math.random() * (height * 0.4);
            this.baseSpeed = 3.3 + Math.random() * 1.8;
            this.speed = this.baseSpeed;
            this.timer = 450 + Math.random() * 550; // flies every 7-11 seconds
            this.isBoosting = false;
          }
          return;
        }

        // Handle active booster state
        if (this.isBoosting) {
          this.boostTimer--;
          if (this.boostTimer <= 0) {
            this.isBoosting = false;
            this.speed = this.baseSpeed;
          }
        }

        this.x += this.speed;
        this.y += Math.sin(this.x * 0.012) * (this.isBoosting ? 0.4 : 0.8) - 0.2;
        this.angle = -0.12 + Math.cos(this.x * 0.012) * (this.isBoosting ? 0.03 : 0.06);
        this.wingLightBlink = (this.wingLightBlink + 1) % 40;

        // Spawn Jetpack Rocket Flames and Sparks from Buzz's back/thrusters
        const thrusterY1 = this.y + this.height * 0.12;
        const thrusterY2 = this.y - this.height * 0.02;
        const thrusterX = this.x - this.width * 0.26;

        const count = this.isBoosting ? 4 : 2;
        for (let i = 0; i < count; i++) {
          flameParticles.push(new BuzzFlameParticle(thrusterX, thrusterY1 + (Math.random() * 6 - 3), this.isBoosting));
          flameParticles.push(new BuzzFlameParticle(thrusterX - 8, thrusterY2 + (Math.random() * 6 - 3), this.isBoosting));
        }

        // Spawn occasional cartoon smoke puffs behind the flame
        if (Math.random() > 0.45) {
          particles.push(new PuffParticle(thrusterX - 25, thrusterY1, Math.random() > 0.5));
        }

        if (this.x > width + 180 || this.y < -120) {
          this.active = false;
          this.isBoosting = false;
        }
      }

      draw(c: CanvasRenderingContext2D) {
        if (!this.active) return;
        c.save();
        c.translate(this.x, this.y);
        c.rotate(this.angle);

        // 1. Draw Multi-Layer Jetpack Rocket Flames (Dual Thrusters behind torso & wing)
        const flameLength = (this.isBoosting ? 65 : 38) + Math.random() * (this.isBoosting ? 28 : 16);
        const flameWidth = this.isBoosting ? 15 : 10;

        const thrusters = [
          { x: -this.width * 0.20, y: this.height * 0.16, rot: 0.15 },
          { x: -this.width * 0.32, y: -this.height * 0.02, rot: -0.05 },
        ];

        thrusters.forEach((thruster) => {
          c.save();
          c.translate(thruster.x, thruster.y);
          c.rotate(thruster.rot);

          // Outer Flame (Fierce Red-Orange / Blue Plasma on Boost)
          const outerGrad = c.createLinearGradient(0, 0, -flameLength, 0);
          outerGrad.addColorStop(0, this.isBoosting ? "#00E5FF" : "#FF1744");
          outerGrad.addColorStop(0.35, this.isBoosting ? "#76FF03" : "#FF5722");
          outerGrad.addColorStop(0.8, this.isBoosting ? "#FFF176" : "#FF9100");
          outerGrad.addColorStop(1, "rgba(255, 235, 59, 0)");

          c.fillStyle = outerGrad;
          c.shadowColor = this.isBoosting ? "#00E5FF" : "#FF6D00";
          c.shadowBlur = this.isBoosting ? 20 : 12;

          c.beginPath();
          c.moveTo(0, -flameWidth);
          c.quadraticCurveTo(-flameLength * 0.45, -flameWidth * 0.8, -flameLength, 0);
          c.quadraticCurveTo(-flameLength * 0.45, flameWidth * 0.8, 0, flameWidth);
          c.closePath();
          c.fill();

          // Inner Hot Core (White-Yellow Plasma)
          const innerLength = flameLength * 0.58;
          const innerWidth = flameWidth * 0.5;
          const innerGrad = c.createLinearGradient(0, 0, -innerLength, 0);
          innerGrad.addColorStop(0, "#FFFFFF");
          innerGrad.addColorStop(0.6, this.isBoosting ? "#E0F7FA" : "#FFF59D");
          innerGrad.addColorStop(1, "rgba(255, 255, 255, 0)");

          c.fillStyle = innerGrad;
          c.shadowBlur = 8;
          c.beginPath();
          c.moveTo(0, -innerWidth);
          c.quadraticCurveTo(-innerLength * 0.4, -innerWidth * 0.7, -innerLength, 0);
          c.quadraticCurveTo(-innerLength * 0.4, innerWidth * 0.7, 0, innerWidth);
          c.closePath();
          c.fill();

          c.restore();
        });

        // 2. Draw Buzz Lightyear Render
        if (buzzImgLoaded) {
          c.drawImage(
            buzzImg,
            -this.width / 2,
            -this.height / 2,
            this.width,
            this.height
          );
        } else {
          // Fallback stylized Space Ranger shuttle while loading
          c.fillStyle = "#70BA37";
          c.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        }

        // 3. Wingtip Navigation Blinking LED Lights (Green Left, Red Right)
        const isBlinkOn = this.wingLightBlink < 26;
        if (isBlinkOn) {
          // Left Wingtip (Green Beacon)
          c.save();
          c.fillStyle = "#00E676";
          c.shadowColor = "#00E676";
          c.shadowBlur = 10;
          c.beginPath();
          c.arc(-this.width * 0.46, -this.height * 0.28, 3.5, 0, Math.PI * 2);
          c.fill();
          c.restore();

          // Right Wingtip (Red Beacon)
          c.save();
          c.fillStyle = "#FF1744";
          c.shadowColor = "#FF1744";
          c.shadowBlur = 10;
          c.beginPath();
          c.arc(this.width * 0.38, this.height * 0.02, 3.5, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }

        c.restore();
      }
    }

    const buzzFlier = new BuzzLightyearFlier();

    // Multi-Layer Depth Cloud Class
    class Cloud {
      x: number;
      baseY: number;
      layer: number; // 0: Background, 1: Midground, 2: Foreground
      scale: number;
      baseScale: number;
      targetScale: number;
      speed: number;
      parallaxFactor: number;
      opacity: number;
      breezeX: number;
      breezeY: number;
      squashStretch: number;
      pulse: number;
      isDragging: boolean;
      isSuper: boolean;

      constructor(x?: number, y?: number, layer = 1) {
        this.layer = layer;
        this.x = x ?? Math.random() * width;
        this.baseY = y ?? (60 + Math.random() * (height - 120));

        if (layer === 0) {
          // Background: small, soft, slow parallax
          this.baseScale = 0.42 + Math.random() * 0.2;
          this.parallaxFactor = 0.18;
          this.speed = 0.14 + Math.random() * 0.16;
          this.opacity = 0.55 + Math.random() * 0.15;
        } else if (layer === 2) {
          // Foreground: chunky, crisp, fast parallax
          this.baseScale = 1.05 + Math.random() * 0.35;
          this.parallaxFactor = 0.85;
          this.speed = 0.45 + Math.random() * 0.3;
          this.opacity = 0.96 + Math.random() * 0.04;
        } else {
          // Midground: standard iconic Andy cloud
          this.baseScale = 0.72 + Math.random() * 0.25;
          this.parallaxFactor = 0.45;
          this.speed = 0.26 + Math.random() * 0.22;
          this.opacity = 0.88 + Math.random() * 0.08;
        }

        this.scale = this.baseScale;
        this.targetScale = this.baseScale;
        this.breezeX = 0;
        this.breezeY = 0;
        this.squashStretch = 1;
        this.pulse = Math.random() * Math.PI * 2;
        this.isDragging = false;
        this.isSuper = false;
      }

      get screenY() {
        if (this.isDragging) return this.baseY;
        // Continuous wrapping relative to viewport
        const loopHeight = height + 360;
        const offset = (this.baseY - currentScrollY * this.parallaxFactor) % loopHeight;
        return ((offset + loopHeight) % loopHeight) - 80;
      }

      get radius() {
        return 60 * this.scale;
      }

      draw(c: CanvasRenderingContext2D) {
        c.save();
        const drawY = this.screenY + this.breezeY;
        const drawX = this.x + this.breezeX;
        c.translate(drawX, drawY);

        const liftEffect = this.isDragging ? 1.18 : 1;
        const superBreathing = this.isSuper ? 1 + Math.sin(this.pulse * 1.5) * 0.05 : 1;
        const curScale = this.scale * liftEffect * superBreathing;

        c.scale(curScale * this.squashStretch, curScale / this.squashStretch);

        // High-Performance Toy Story Flat Shadow (Zero Gaussian Blur - 100% GPU Composited)
        if (this.layer > 0 || this.isDragging || this.isSuper) {
          const shadowOffsetX = this.isDragging ? 4 : (this.layer === 2 ? 3 : 2);
          const shadowOffsetY = this.isDragging ? 8 : (this.layer === 2 ? 5 : (this.isSuper ? 6 : 3));
          const shadowAlpha = this.isDragging ? 0.22 : (this.layer === 2 ? 0.14 : 0.07);

          c.save();
          c.translate(shadowOffsetX, shadowOffsetY);
          c.fillStyle = this.isSuper ? "rgba(234, 179, 8, 0.3)" : `rgba(0, 30, 80, ${shadowAlpha})`;
          c.beginPath();
          c.arc(-32, 2, 24, 0, Math.PI * 2);
          c.arc(0, -20, 32, 0, Math.PI * 2);
          c.arc(36, 0, 26, 0, Math.PI * 2);
          c.arc(2, 6, 28, 0, Math.PI * 2);
          c.rect(-36, 4, 76, 22);
          c.arc(-30, 16, 12, 0, Math.PI * 2);
          c.arc(30, 16, 12, 0, Math.PI * 2);
          c.fill();
          c.restore();
        }

        // Andy's Room Iconic Wallpaper Cloud Shape
        c.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;

        c.beginPath();
        c.arc(-32, 2, 24, 0, Math.PI * 2);
        c.arc(0, -20, 32, 0, Math.PI * 2);
        c.arc(36, 0, 26, 0, Math.PI * 2);
        c.arc(2, 6, 28, 0, Math.PI * 2);
        c.rect(-36, 4, 76, 22);
        c.fill();

        c.beginPath();
        c.arc(-30, 16, 12, 0, Math.PI * 2);
        c.arc(30, 16, 12, 0, Math.PI * 2);
        c.fill();

        // Super Cloud Golden Crest & Tag
        if (this.isSuper) {
          c.fillStyle = "#FED130";
          c.strokeStyle = "#000000";
          c.lineWidth = 2.5;
          c.beginPath();
          c.arc(0, -10, 14, 0, Math.PI * 2);
          c.fill();
          c.stroke();

          c.fillStyle = "#C0000C";
          c.font = "bold 13px sans-serif";
          c.textAlign = "center";
          c.textBaseline = "middle";
          c.fillText("★", 0, -10);

          c.fillStyle = "#006495";
          c.strokeStyle = "#000000";
          c.lineWidth = 1.5;
          c.beginPath();
          c.roundRect(-42, 10, 84, 18, 9);
          c.fill();
          c.stroke();

          c.fillStyle = "#FFFFFF";
          c.font = "800 9px sans-serif";
          c.fillText("SUPER CLOUD ⭐", 0, 20);
        }

        c.restore();
      }

      update() {
        this.pulse += 0.03;

        // Smooth elasticity back to normal
        this.squashStretch += (1 - this.squashStretch) * 0.12;
        this.scale += (this.targetScale - this.scale) * 0.08;

        // Dampen mouse breeze wave
        this.breezeX *= 0.9;
        this.breezeY *= 0.9;

        // Mouse breeze proximity wave
        if (isMouseActive && !this.isDragging) {
          const drawY = this.screenY;
          const dist = Math.hypot(this.x - mouseX, drawY - mouseY);
          if (dist < 140 && dist > 1) {
            const push = (1 - dist / 140) * 3.2 * (this.layer === 2 ? 1.5 : 1);
            this.breezeX += ((this.x - mouseX) / dist) * push;
            this.breezeY += ((drawY - mouseY) / dist) * push;
            this.squashStretch = 1.08;
          }
        }

        // Scroll Velocity Wind push effect
        if (!this.isDragging) {
          const windPush = scrollVelocity * 0.14 * this.parallaxFactor;
          this.x += this.speed + windPush;

          // Velocity squash response
          if (Math.abs(scrollVelocity) > 2) {
            const velSquash = 1 + Math.min(0.28, Math.abs(scrollVelocity) * 0.007);
            this.squashStretch = velSquash;
          }

          // Offscreen horizontal wrap
          if (this.x - 140 * this.scale > width) {
            this.x = -150 * this.scale;
            this.baseY = 50 + Math.random() * (height - 100);
            if (this.isSuper && clouds.length >= 16) {
              this.isSuper = false;
              this.baseScale = 0.65 + Math.random() * 0.4;
              this.targetScale = this.baseScale;
            }
          }
        }
      }
    }

    class PuffParticle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      alpha: number;
      decay: number;
      isGold: boolean;

      constructor(x: number, y: number, isGold = false) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = 2.5 + Math.random() * 5.5;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.radius = 12 + Math.random() * 18;
        this.alpha = 1;
        this.decay = 0.03 + Math.random() * 0.02;
        this.isGold = isGold;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vx *= 0.94;
        this.vy *= 0.94;
        this.alpha -= this.decay;
        this.radius *= 0.97;
      }
      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.fillStyle = this.isGold
          ? `rgba(253, 208, 47, ${Math.max(0, this.alpha)})`
          : `rgba(255, 255, 255, ${Math.max(0, this.alpha * 0.9)})`;
        c.beginPath();
        c.arc(this.x, this.y, Math.max(1, this.radius), 0, Math.PI * 2);
        c.fill();
        c.restore();
      }
    }

    class ComicBadge {
      x: number;
      y: number;
      text: string;
      alpha: number;
      scale: number;
      vy: number;

      constructor(x: number, y: number, text = "POP!") {
        this.x = x;
        this.y = y;
        this.text = text;
        this.alpha = 1;
        this.scale = 0.5;
        this.vy = -1.8;
      }
      update() {
        this.y += this.vy;
        this.scale += (1.2 - this.scale) * 0.15;
        this.alpha -= 0.025;
      }
      draw(c: CanvasRenderingContext2D) {
        c.save();
        c.translate(this.x, this.y);
        c.scale(this.scale, this.scale);
        c.globalAlpha = Math.max(0, this.alpha);

        c.fillStyle = "#FF6D5E";
        c.strokeStyle = "#000000";
        c.lineWidth = 2.5;
        c.beginPath();
        c.roundRect(-35, -16, 70, 28, 14);
        c.fill();
        c.stroke();

        c.fillStyle = "#FFFFFF";
        c.font = "900 13px sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(this.text, 0, -1);
        c.restore();
      }
    }

    // Initialize 16 Multi-Layer Clouds (6 Background, 6 Midground, 4 Foreground)
    const clouds: Cloud[] = [];
    const particles: PuffParticle[] = [];
    const badges: ComicBadge[] = [];

    // Background Layer
    for (let i = 0; i < 6; i++) {
      clouds.push(new Cloud((width / 6) * i + (Math.random() * 60 - 30), 40 + Math.random() * (height - 80), 0));
    }
    // Midground Layer
    for (let i = 0; i < 6; i++) {
      clouds.push(new Cloud((width / 6) * i + (Math.random() * 80 - 40), 60 + Math.random() * (height - 100), 1));
    }
    // Foreground Layer
    for (let i = 0; i < 4; i++) {
      clouds.push(new Cloud((width / 4) * i + (Math.random() * 100 - 50), 100 + Math.random() * (height - 160), 2));
    }

    let activeCloud: Cloud | null = null;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let clickStartTime = 0;
    let didDragMove = false;

    const getPos = (e: MouseEvent | TouchEvent) => {
      if ("touches" in e && e.touches.length > 0) {
        return { x: e.touches[0].clientX, y: e.touches[0].clientY };
      }
      const me = e as MouseEvent;
      return { x: me.clientX, y: me.clientY };
    };

    const handlePointerDown = (e: MouseEvent | TouchEvent) => {
      const pos = getPos(e);
      clickStartTime = Date.now();
      didDragMove = false;

      // Check if user clicked directly on flying Buzz Lightyear
      if (buzzFlier.active) {
        const distToBuzz = Math.hypot(pos.x - buzzFlier.x, pos.y - buzzFlier.y);
        if (distToBuzz < 65) {
          buzzFlier.boost();
          playPopSound(true);
          badges.push(new ComicBadge(buzzFlier.x, buzzFlier.y - 35, "TO INFINITY! 🚀"));
          return;
        }
      }

      // Find topmost hit cloud (foreground layers checked first)
      for (let i = clouds.length - 1; i >= 0; i--) {
        const c = clouds[i];
        const dist = Math.hypot(pos.x - c.x, pos.y - c.screenY);
        if (dist < c.radius * 1.35) {
          activeCloud = c;
          c.isDragging = true;
          c.baseY = c.screenY; // lock to current screen position
          c.squashStretch = 1.18;
          dragOffsetX = pos.x - c.x;
          dragOffsetY = pos.y - c.baseY;
          canvas.style.cursor = "grabbing";
          break;
        }
      }
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const pos = getPos(e);
      if (!activeCloud) {
        let hovering = false;
        for (const c of clouds) {
          if (Math.hypot(pos.x - c.x, pos.y - c.screenY) < c.radius * 1.3) {
            hovering = true;
            break;
          }
        }
        canvas.style.cursor = hovering ? "grab" : "default";
        return;
      }

      const distMoved = Math.hypot(pos.x - (activeCloud.x + dragOffsetX), pos.y - (activeCloud.baseY + dragOffsetY));
      if (distMoved > 6) {
        didDragMove = true;
      }

      activeCloud.x = pos.x - dragOffsetX;
      activeCloud.baseY = pos.y - dragOffsetY;

      // Check collision for Super Cloud merge
      for (let i = 0; i < clouds.length; i++) {
        const other = clouds[i];
        if (other !== activeCloud) {
          const collisionDist = Math.hypot(activeCloud.x - other.x, activeCloud.screenY - other.screenY);
          const mergeThreshold = 90 * Math.max(activeCloud.scale, other.scale);

          if (collisionDist < mergeThreshold) {
            other.targetScale = Math.min(2.1, Math.max(other.scale, activeCloud.scale) * 1.45);
            other.isSuper = true;
            other.layer = 2; // bring to foreground
            other.squashStretch = 1.35;
            other.speed = Math.min(other.speed, 0.3);

            playPopSound(true);

            for (let p = 0; p < 14; p++) {
              particles.push(new PuffParticle(other.x, other.screenY, Math.random() > 0.4));
            }
            badges.push(new ComicBadge(other.x, other.screenY - 45, "SUPER! ⭐"));

            const activeIdx = clouds.indexOf(activeCloud);
            if (activeIdx > -1) clouds.splice(activeIdx, 1);
            activeCloud = null;
            canvas.style.cursor = "default";

            setTimeout(() => {
              clouds.push(new Cloud(-140, 50 + Math.random() * (height - 100), 1));
            }, 2200);

            break;
          }
        }
      }
    };

    const handlePointerUp = () => {
      if (!activeCloud) return;
      const clickDuration = Date.now() - clickStartTime;

      if (!didDragMove && clickDuration < 320) {
        const popX = activeCloud.x;
        const popY = activeCloud.screenY;

        playPopSound(false);

        for (let p = 0; p < 8; p++) {
          particles.push(new PuffParticle(popX, popY, false));
        }

        const popPhrases = ["POP!", "*Puff!*", "Woosh!"];
        const chosenPhrase = popPhrases[Math.floor(Math.random() * popPhrases.length)];
        badges.push(new ComicBadge(popX, popY - 20, chosenPhrase));

        const idx = clouds.indexOf(activeCloud);
        if (idx > -1) clouds.splice(idx, 1);

        setTimeout(() => {
          clouds.push(new Cloud(-140, 50 + Math.random() * (height - 100), 1));
        }, 1200);
      } else {
        activeCloud.isDragging = false;
        activeCloud.squashStretch = 0.9;
      }

      activeCloud = null;
      canvas.style.cursor = "default";
    };

    canvas.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("mousemove", handlePointerMove);
    window.addEventListener("mouseup", handlePointerUp);

    canvas.addEventListener("touchstart", handlePointerDown, { passive: true });
    window.addEventListener("touchmove", handlePointerMove, { passive: true });
    window.addEventListener("touchend", handlePointerUp);

    let animationFrameId: number;
    let isTabHidden = document.hidden;
    let cachedGradZone = -1;
    let cachedGradHeight = -1;
    let cachedSkyGrad: CanvasGradient | null = null;

    const handleVisibilityChange = () => {
      isTabHidden = document.hidden;
      if (!isTabHidden) {
        animationFrameId = requestAnimationFrame(animate);
      } else {
        cancelAnimationFrame(animationFrameId);
      }
    };
    document.addEventListener("visibilitychange", handleVisibilityChange);

    const animate = () => {
      if (isTabHidden) return;
      // Smooth dampening for scroll velocity wind
      scrollVelocity += (targetScrollVelocity - scrollVelocity) * 0.12;
      targetScrollVelocity *= 0.84;

      // 1. Draw Cached Day-to-Sunset-to-Dusk Canvas Gradient (recompute only on zone/height change)
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const scrollProgress = Math.min(1, Math.max(0, currentScrollY / maxScroll));
      const zone =
        scrollProgress < 0.45 ? 0 : scrollProgress < 0.625 ? 1 : scrollProgress < 0.8 ? 2 : 3;

      if (!cachedSkyGrad || cachedGradZone !== zone || cachedGradHeight !== height) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
        if (zone === 0) {
          skyGrad.addColorStop(0, "#389DE6");
          skyGrad.addColorStop(0.5, "#4AA3E0");
          skyGrad.addColorStop(1, "#58B2F0");
        } else if (zone === 1) {
          skyGrad.addColorStop(0, "#389DE6");
          skyGrad.addColorStop(0.5, "#4AA3E0");
          skyGrad.addColorStop(1, "#FBBF24");
        } else if (zone === 2) {
          skyGrad.addColorStop(0, "#2563EB");
          skyGrad.addColorStop(0.5, "#F59E0B");
          skyGrad.addColorStop(1, "#FBBF24");
        } else {
          skyGrad.addColorStop(0, "#1E1B4B");
          skyGrad.addColorStop(0.6, "#312E81");
          skyGrad.addColorStop(1, "#4338CA");
        }
        cachedSkyGrad = skyGrad;
        cachedGradZone = zone;
        cachedGradHeight = height;
      }

      ctx.fillStyle = cachedSkyGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw twinkling stars if in deep dusk/space section
      if (scrollProgress > 0.65) {
        const starFade = Math.min(1, (scrollProgress - 0.65) / 0.3);
        ctx.save();
        for (const s of backgroundStars) {
          s.alpha += s.speed;
          const currentAlpha = ((Math.sin(s.alpha) + 1) / 2) * starFade;
          ctx.fillStyle = `rgba(255, 255, 255, ${currentAlpha * 0.8})`;
          ctx.beginPath();
          ctx.arc(s.x * width, s.y * height, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Update & Draw Multi-Layer Clouds (Layer-ordered without 60 FPS array re-sorting overhead)
      for (let i = 0; i < clouds.length; i++) {
        clouds[i].update();
        clouds[i].draw(ctx);
      }

      // 3. Update & Draw Flame Particles (behind Buzz)
      for (let i = flameParticles.length - 1; i >= 0; i--) {
        const fp = flameParticles[i];
        fp.update();
        fp.draw(ctx);
        if (fp.alpha <= 0) flameParticles.splice(i, 1);
      }

      // 4. Update & Draw Buzz Lightyear Flier
      buzzFlier.update();
      buzzFlier.draw(ctx);

      // 4. Update & Draw Smoke Particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.update();
        p.draw(ctx);
        if (p.alpha <= 0) particles.splice(i, 1);
      }

      // 5. Update & Draw Comic Text Badges
      for (let i = badges.length - 1; i >= 0; i--) {
        const b = badges[i];
        b.update();
        b.draw(ctx);
        if (b.alpha <= 0) badges.splice(i, 1);
      }

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMoveGlobal);

      canvas.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("mousemove", handlePointerMove);
      window.removeEventListener("mouseup", handlePointerUp);

      canvas.removeEventListener("touchstart", handlePointerDown);
      window.removeEventListener("touchmove", handlePointerMove);
      window.removeEventListener("touchend", handlePointerUp);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, [soundEnabled]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-auto z-0"
        title="Interactive Andy's Room Clouds with Parallax Scroll & Wind Waves!"
      />
      {/* Sound Toggle Floating Widget in Bottom Corner */}
      <button
        onClick={() => setSoundEnabled((prev) => !prev)}
        className="fixed bottom-4 left-4 z-40 bg-white/95 hover:bg-white text-black px-3.5 py-1.5 rounded-full border-2 border-black shadow-[3px_3px_0px_#000] text-xs font-black flex items-center gap-1.5 transition-transform hover:scale-105 select-none"
        title="Toggle Toy Sound Effects"
      >
        <span>{soundEnabled ? "🔊 Sound ON" : "🔇 Sound OFF"}</span>
      </button>
    </>
  );
}
