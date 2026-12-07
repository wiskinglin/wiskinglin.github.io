$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
$dir = $PSScriptRoot
# 7x9 點陣 K（1=金色點），5x? 固定格
$K = @(
  '1000001',
  '1000010',
  '1000100',
  '1001000',
  '1110000',
  '1001000',
  '1000100',
  '1000010',
  '1000001'
)
$rows = $K.Count; $cols = 7
$gold = '#d4af37'; $bg = '#09090c'

# --- SVG（64 單位畫布）---
$cell = 5.6; $ox = (64 - $cols * $cell) / 2; $oy = (64 - $rows * $cell) / 2; $d = 4.0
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

# --- PNG ---
function New-Png($size, $path, $radiusRatio, $dotRatio) {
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
  $cs = $size * 0.78 / $rows
  $px = ($size - $cols * $cs) / 2; $py = ($size - $rows * $cs) / 2
  $ds = [math]::Max(1, [math]::Round($cs * $dotRatio))
  $br = New-Object System.Drawing.SolidBrush ([System.Drawing.ColorTranslator]::FromHtml($gold))
  for ($r = 0; $r -lt $rows; $r++) { for ($c = 0; $c -lt $cols; $c++) {
    if ($K[$r][$c] -eq '1') {
      $x = [math]::Round($px + $c * $cs + ($cs - $ds) / 2); $y = [math]::Round($py + $r * $cs + ($cs - $ds) / 2)
      $g.FillRectangle($br, $x, $y, $ds, $ds)
    } } }
  $bmp.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $g.Dispose(); $bmp.Dispose()
}
New-Png 16 "$dir\favicon-16x16.png" 0.2 0.85
New-Png 32 "$dir\favicon-32x32.png" 0.2 0.75
New-Png 180 "$dir\apple-touch-icon.png" 0 0.72
Write-Host 'favicon 已產生'
