'use client';

import React from 'react';
import { CaregiverSidebar } from '@/components/layout/CaregiverSidebar';

export default function CaregiverLayout({ children }) {
  return <CaregiverSidebar>{children}</CaregiverSidebar>;
}