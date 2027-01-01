"use client";

// Єдина точка підключення GSAP: тут реєструються плагіни.
// Анімації імпортують gsap, ScrollTrigger і useGSAP лише звідси.
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger, useGSAP };
