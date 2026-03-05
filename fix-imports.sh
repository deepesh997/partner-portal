#!/bin/bash

# List of files to update
files=(
  "/src/app/components/pages/AddLead.tsx"
  "/src/app/components/forms/NewLeadForm.tsx"
  "/src/app/components/pages/NewChat.tsx"
  "/src/app/components/pages/Projects.tsx"
  "/src/app/components/pages/MyProfile.tsx"
  "/src/app/components/pages/ProductDetail.tsx"
  "/src/app/components/pages/AddProduct.tsx"
  "/src/app/components/pages/ProductAnalytics.tsx"
  "/src/app/components/pages/DemoRequests.tsx"
  "/src/app/components/pages/ViewFeedback.tsx"
  "/src/app/components/pages/ActivityLog.tsx"
  "/src/app/components/pages/ReleaseNotes.tsx"
  "/src/app/components/pages/ProductLifecycle.tsx"
  "/src/app/components/pages/DemoAccountProvisioning.tsx"
  "/src/app/components/pages/ProductSunset.tsx"
  "/src/app/components/pages/PartnerOnboarding.tsx"
  "/src/app/components/pages/UserManagement.tsx"
  "/src/app/components/pages/BusinessProfile.tsx"
  "/src/app/components/pages/Settings.tsx"
  "/src/app/components/pages/TierManagement.tsx"
  "/src/app/components/pages/PartnerDetail.tsx"
  "/src/app/components/pages/RegionManagement.tsx"
  "/src/app/components/pages/ClientPortfolio.tsx"
  "/src/app/components/common/PartnerManagementMenu.tsx"
)

for file in "${files[@]}"; do
  if [ -f "$file" ]; then
    sed -i "s/^import { useState } from 'react';$/import React, { useState } from 'react';/" "$file"
    echo "Updated: $file"
  fi
done
