#!/bin/bash

# Fix all files that have incorrect theme destructuring syntax
# This script will update all files that use "theme: (theme)" to use "theme" instead

# Update files that use "theme: (theme)"
find /home/raju/Project/wms/Lightcrate/LightMobi/LightMobi/app -name "*.tsx" -o -name "*.ts" | xargs grep -l "theme: (theme)" | while read file; do
  echo "Fixing $file"
  sed -i 's/theme: (theme)/theme/g' "$file"
done

echo "Theme destructuring fix complete!"