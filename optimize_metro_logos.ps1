# PowerShell script to optimize metro logos
Add-Type -AssemblyName System.Drawing

# Define the source and destination directories
$sourceDir = "public\metro logos"
$destDir = "public\metro logos\optimized"

# Create optimized directory if it doesn't exist
if (!(Test-Path $destDir)) {
    New-Item -ItemType Directory -Path $destDir -Force
    Write-Host "Created optimized directory: $destDir"
}

# Define sizes to create
$sizes = @(
    @{name="small"; width=32; height=32},
    @{name="medium"; width=64; height=64},
    @{name="large"; width=128; height=128}
)

# Get all PNG files in the metro logos directory
$logoFiles = Get-ChildItem -Path $sourceDir -Filter "*.png" | Where-Object { $_.Name -notlike "*optimized*" }

Write-Host "Found $($logoFiles.Count) metro logo files to optimize"

foreach ($file in $logoFiles) {
    $baseName = [System.IO.Path]::GetFileNameWithoutExtension($file.Name)
    Write-Host "Processing: $($file.Name)"
    
    try {
        # Load the original image
        $originalImage = [System.Drawing.Image]::FromFile($file.FullName)
        
        foreach ($size in $sizes) {
            # Create new bitmap with specified size
            $newImage = New-Object System.Drawing.Bitmap($size.width, $size.height)
            $graphics = [System.Drawing.Graphics]::FromImage($newImage)
            
            # Set high quality rendering
            $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
            $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
            $graphics.CompositingQuality = [System.Drawing.Drawing2D.CompositingQuality]::HighQuality
            
            # Draw the resized image
            $graphics.DrawImage($originalImage, 0, 0, $size.width, $size.height)
            
            # Save the optimized image
            $outputPath = Join-Path $destDir "$baseName-$($size.name).png"
            $newImage.Save($outputPath, [System.Drawing.Imaging.ImageFormat]::Png)
            
            Write-Host "  Created $($size.name) version: $outputPath"
            
            # Clean up
            $graphics.Dispose()
            $newImage.Dispose()
        }
        
        # Clean up original image
        $originalImage.Dispose()
        
    } catch {
        Write-Error "Failed to process $($file.Name): $($_.Exception.Message)"
    }
}

Write-Host "Metro logo optimization completed!"
Write-Host "Optimized logos saved to: $destDir"