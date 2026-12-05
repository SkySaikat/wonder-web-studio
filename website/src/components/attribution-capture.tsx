'use client';
import {useEffect} from 'react';
import {captureAttribution} from '@/lib/attribution';
/** Records the first page and campaign tags of a visit so a later inquiry can say where it came from. */
export function AttributionCapture(){useEffect(()=>{captureAttribution()},[]);return null}
