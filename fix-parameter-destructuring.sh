#!/bin/bash

# Fix all files that have incorrect parameter destructuring syntax
# This script will update all files that use "((theme))" to use "(theme)" instead

# Update files that use "((theme))"
find /home/raju/Project/wms/Lightcrate/LightMobi/LightMobi/app -name "*.tsx" -o -name "*.ts" | xargs grep -l "((theme))" | while read file; do
  echo "Fixing $file"
  sed -i 's/((theme))/\(theme\)/g' "$file"
done

echo "Parameter destructuring fix complete!"