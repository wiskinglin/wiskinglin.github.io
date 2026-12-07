$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$dir = $PSScriptRoot
# Bold dot-matrix K, 9 cols x 9 rows (1 = gold dot). Stem and arms are 3 dots thick.
$K = @(
  '111000111',
  '111001110',
  '111011100',
  '111111000',
  '111110000',
  '111111000',
  '111011100',
  '111001110',
  '111000111'
)
$rows = $K.Count; $cols = 9
$gold = '#d4af37'; $bg = '#09090c'

# --- SVG (64-unit canvas) ---
$cell = 5.8; $ox = (64 - $cols * $cell) / 2; $oy = (64 - $rows * $cell) / 2; $d = 5.4
$sb = New-Object System.Text.StringBuilder
[void]$sb.AppendLine('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">')
[void]$sb.AppendLine("<rect width=`"64`" height=`"64`" rx=`"12`" fill=`"$bg`"/>")
for ($r = 0; $r -lt $rows; $r++) { for ($c = 0; $c -lt $cols; $c++) {
  if ($K[$r][$c] -eq '1') {
    $x = [math]::Round($ox + $c * $cell + ($cell - $d) / 2, 2); $y = [math]::Round($oy + $r * $cell + ($cell - $d) / 2, 2)
    [void]$sb.AppendLine("<rect x=`"$x`" y=`"$y`" width=`"$d`" height=`"$d`" fill=`"$gold`"/>")
  } } }
[void]$sb.AppendLine('</svg>')
[IO.File]::WriteAllText("$dir\favicon.svg", $sb.ToString(), (New-Object System.Text.UTF8Encoding($false)))

# --- PNG: draw at 8x, then downscale for smooth edges ---
function Draw-Big($size, $radiusRatio, $dotRatio) {
  $bmp = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = 'AntiAlias'
  $g.Clear([System.Drawing.Color]::Transparent)
  $rad = $size * $radiusRatio
  $gp = New-Object System.Drawing.Drawing2D.GraphicsPath
  $dia = $rad * 2
  if ($rad -le 0) { $gp.AddRectangle((New-Object System.Drawing.Rectangle 0, 0, $size, $size)) }
  else {
    $gp.AddArc(0, 0, $dia, $dia, 180, 90); $gp.AddArc($size - $dia, 0, $dia, $dia, 270, 90)
    $gp.AddArc($size - $dia, $size - $dia, $dia, $dia, 0, 90); $gp.AddArc(0, $size - $dia, $dia, $dia, 90, 90)
    $gp.CloseFigure()
  }
  $g.FillPath((New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($bg))), $gp)
  $g.SmoothingMode = 'None'
  $cs = $size * 0.8 / $rows
  $px = ($size - $cols * $cs) / 2; $py = ($size - $rows * $cs) / 2
  $ds = [math]::Max(1, [math]::Round($cs * $dotRatio))
  $br = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($gold))
  for ($r = 0; $r -lt $rows; $r++) { for ($c = 0; $c -lt $cols; $c++) {
    if ($K[$r][$c] -eq '1') {
      $x = [math]::Round($px + $c * $cs + ($cs - $ds) / 2); $y = [math]::Round($py + $r * $cs + ($cs - $ds) / 2)
      $g.FillRectangle($br, $x, $y, $ds, $ds)
    } } }
  $g.Dispose()
  return $bmp
}
function New-Png($size, $path, $radiusRatio, $dotRatio) {
  $big = Draw-Big ($size * 8) $radiusRatio $dotRatio
  $out = New-Object System.Drawing.Bitmap $size, $size
  $g = [System.Drawing.Graphics]::FromImage($out)
  $g.InterpolationMode = 'HighQualityBicubic'; $g.PixelOffsetMode = 'HighQuality'
  $g.DrawImage($big, 0, 0, $size, $size)
  $out.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $out.Dispose(); $big.Dispose()
}
New-Png 16 "$dir\favicon-16x16.png" 0.2 1.0
New-Png 32 "$dir\favicon-32x32.png" 0.2 0.96
New-Png 180 "$dir\apple-touch-icon.png" 0 0.96
Write-Host 'favicon done'
