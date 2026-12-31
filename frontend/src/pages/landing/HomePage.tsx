import { Attendance } from '@/components/landing/home/Attendance';
import { Bento } from '@/components/landing/home/bento/Bento';
import { Connect } from '@/components/landing/home/Connect';
import { CtaBreaker } from '@/components/landing/sections/CtaBreaker';
import { DayDial } from '@/components/landing/home/DayDial';
import { Deadline } from '@/components/landing/home/Deadline';
import { Hero } from '@/components/landing/home/hero/Hero';
import { Modules } from '@/components/landing/home/modules/Modules';
import { Power } from '@/components/landing/home/Power';
import { PriceTeaser } from '@/components/landing/home/PriceTeaser';
import { Quote } from '@/components/landing/home/Quote';
import { Stats } from '@/components/landing/home/Stats';

// `/`
export const HomePage = () => (
  <>
    <Hero />
    <Quote />
    <Modules />
    <Deadline />
    <Stats />
    <Attendance />
    <Bento />
    <Connect />
    <Power />
    <DayDial />
    <PriceTeaser />
    <CtaBreaker />
  </>
);
