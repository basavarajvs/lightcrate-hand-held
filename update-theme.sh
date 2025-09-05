#!/bin/bash

# Update all files that use the old theme structure
# This script will update all files that use { colors }, { spacing }, or { typography } 
# to use the new theme structure

# Update files that use { colors }
find /home/raju/Project/wms/Lightcrate/LightMobi/LightMobi/app -name "*.tsx" -o -name "*.ts" | xargs grep -l "{ colors" | while read file; do
  echo "Updating $file"
  sed -i 's/{ colors }/(theme)/g' "$file"
  sed -i 's/colors\./theme.colors./g' "$file"
done

# Update files that use { spacing }
find /home/raju/Project/wms/Lightcrate/LightMobi/LightMobi/app -name "*.tsx" -o -name "*.ts" | xargs grep -l "{ spacing" | while read file; do
  echo "Updating $file"
  sed -i 's/{ spacing }/(theme)/g' "$file"
  sed -i 's/spacing\./theme.spacing./g' "$file"
done

# Update files that use { typography }
find /home/raju/Project/wms/Lightcrate/LightMobi/LightMobi/app -name "*.tsx" -o -name "*.ts" | xargs grep -l "{ typography" | while read file; do
  echo "Updating $file"
  sed -i 's/{ typography }/(theme)/g' "$file"
  sed -i 's/typography\./theme.fonts./g' "$file"
done

echo "Theme update complete!"