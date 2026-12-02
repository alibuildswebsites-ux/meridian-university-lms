"use client";
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/lib/use-reduced-motion";
import { cn } from "@/lib/utils";
type Props={children:ReactNode;className?:string;delay?:number;y?:number;blur?:number};
export function Reveal({children,className,delay=0,y=16,blur=10}:Props){const ref=useRef<HTMLDivElement>(null);const reduce=usePrefersReducedMotion();useGSAP(()=>{if(reduce||!ref.current)return;gsap.fromTo(ref.current,{opacity:0,y,filter:`blur(${blur}px)`},{opacity:1,y:0,filter:"blur(0px)",duration:1.2,delay,ease:"power2.out",clearProps:"all",scrollTrigger:{trigger:ref.current,start:"top 88%",once:true}})},{scope:ref,dependencies:[reduce,delay,y,blur]});return <div ref={ref} data-reveal className={cn(className)}>{children}</div>}
