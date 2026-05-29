param(
  [string]$OutputDir = "$(Join-Path $PSScriptRoot '..\public')"
)

Add-Type -AssemblyName System.Drawing

function New-Icon {
  param(
    [int]$Size,
    [string]$Path
  )

  $bmp = New-Object System.Drawing.Bitmap $Size, $Size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::ClearTypeGridFit

  $rect = New-Object System.Drawing.Rectangle 0, 0, $Size, $Size
  $colorTop = [System.Drawing.Color]::FromArgb(255, 34, 197, 94)
  $colorBottom = [System.Drawing.Color]::FromArgb(255, 22, 163, 74)
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, $colorTop, $colorBottom, 90
  $g.FillRectangle($brush, $rect)
  $brush.Dispose()

  $text = "SF"
  $targetWidth = $Size * 0.72
  $targetHeight = $Size * 0.52

  $fontFamily = New-Object System.Drawing.FontFamily "Segoe UI"
  $font = $null

  for ($fs = [int]($Size * 0.62); $fs -ge 12; $fs -= 2) {
    if ($font) { $font.Dispose() }
    $font = New-Object System.Drawing.Font -ArgumentList @(
      $fontFamily,
      $fs,
      [System.Drawing.FontStyle]::Bold,
      [System.Drawing.GraphicsUnit]::Pixel
    )
    $measure = $g.MeasureString($text, $font)
    if ($measure.Width -le $targetWidth -and $measure.Height -le $targetHeight) {
      break
    }
  }

  $format = New-Object System.Drawing.StringFormat
  $format.Alignment = [System.Drawing.StringAlignment]::Center
  $format.LineAlignment = [System.Drawing.StringAlignment]::Center

  $shadowOffset = [Math]::Max(1, [int]($Size / 64))
  $shadowBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(120, 12, 92, 45))
  $foregroundBrush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(255, 255, 255, 255))

  $shadowRect = New-Object System.Drawing.RectangleF $shadowOffset, $shadowOffset, $Size, $Size
  $textRect = New-Object System.Drawing.RectangleF 0, 0, $Size, $Size

  $g.DrawString($text, $font, $shadowBrush, $shadowRect, $format)
  $g.DrawString($text, $font, $foregroundBrush, $textRect, $format)

  $bmp.Save($Path, [System.Drawing.Imaging.ImageFormat]::Png)

  $foregroundBrush.Dispose()
  $shadowBrush.Dispose()
  $format.Dispose()
  $font.Dispose()
  $g.Dispose()
  $bmp.Dispose()
}

$OutputDir = Resolve-Path $OutputDir

$targets = @{
  "icon-512x512.png" = 512
  "icon-192x192.png" = 192
  "apple-icon.png" = 180
  "icon-light-32x32.png" = 32
  "icon-dark-32x32.png" = 32
}

foreach ($name in $targets.Keys) {
  $outPath = Join-Path $OutputDir $name
  New-Icon -Size $targets[$name] -Path $outPath
}

Write-Host "Generated icons in $OutputDir"
