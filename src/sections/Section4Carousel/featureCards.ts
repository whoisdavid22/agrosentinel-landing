import type { LucideIcon } from 'lucide-react';
import { Droplets, Box, Satellite, Camera, TrendingUp, History } from 'lucide-react';

export interface FeatureCard {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  backStat1: string;
  backStat2: string;
  color: string;
}

export const FEATURE_CARDS: FeatureCard[] = [
  {
    icon: Droplets,
    title: 'Decisión Autónoma',
    subtitle: 'Claude razona sobre datos ya calculados con FAO-56',
    backStat1: 'CONFIANZA: ALTA',
    backStat2: 'APERTURA: 65%',
    color: '#7d2c44',
  },
  {
    icon: Box,
    title: 'Válvula 3D',
    subtitle: 'Riego dosificado con apertura proporcional 0-100%',
    backStat1: 'CAUDAL: 4.2 L/min',
    backStat2: 'ESTADO: ABIERTA',
    color: '#268a4a',
  },
  {
    icon: Satellite,
    title: 'Clima Real (NASA)',
    subtitle: 'Radiación solar y temperatura de NASA POWER',
    backStat1: 'RADIACIÓN: 16.9 kWh/m²',
    backStat2: 'FUENTE: NASA POWER',
    color: '#2d6e8f',
  },
  {
    icon: Camera,
    title: 'Análisis de Imagen',
    subtitle: 'Claude Vision clasifica 9 zonas del campo en la foto',
    backStat1: 'ZONAS: 9',
    backStat2: 'MODELO: Claude Vision',
    color: '#b8791f',
  },
  {
    icon: TrendingUp,
    title: 'Impacto y ODS',
    subtitle: 'Ahorro de agua real vs. riego convencional',
    backStat1: 'AHORRO: 42 L/m²',
    backStat2: 'ODS: 2 · 6 · 13',
    color: '#7d2c44',
  },
  {
    icon: History,
    title: 'Validación Histórica',
    subtitle: 'Simulación FAO-56 con 90 días de clima real',
    backStat1: 'RIEGOS: 23 de 90 días',
    backStat2: 'FUENTE: NASA POWER',
    color: '#268a4a',
  },
];
