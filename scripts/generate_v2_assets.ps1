Add-Type -AssemblyName System.Drawing

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
$out = Join-Path $root "src\assets\generated\v2"
New-Item -ItemType Directory -Force -Path $out | Out-Null

function New-Canvas {
  param([int]$Width, [int]$Height, [string]$Top, [string]$Bottom)

  $bitmap = New-Object System.Drawing.Bitmap $Width, $Height
  $graphics = [System.Drawing.Graphics]::FromImage($bitmap)
  $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $rect = New-Object System.Drawing.Rectangle 0, 0, $Width, $Height
  $brush = New-Object System.Drawing.Drawing2D.LinearGradientBrush $rect, ([System.Drawing.ColorTranslator]::FromHtml($Top)), ([System.Drawing.ColorTranslator]::FromHtml($Bottom)), 90
  $graphics.FillRectangle($brush, $rect)
  $brush.Dispose()

  return @{ Bitmap = $bitmap; Graphics = $graphics; Width = $Width; Height = $Height }
}

function Save-Canvas {
  param($Canvas, [string]$Name)

  $path = Join-Path $out $Name
  $Canvas.Graphics.Dispose()
  $Canvas.Bitmap.Save($path, [System.Drawing.Imaging.ImageFormat]::Png)
  $Canvas.Bitmap.Dispose()
}

function Add-Stars {
  param($G, [int]$Width, [int]$Height, [int]$Count, [int]$Seed, [string]$Color = "#d7f5ff")

  $rng = New-Object System.Random $Seed
  $base = [System.Drawing.ColorTranslator]::FromHtml($Color)
  for ($i = 0; $i -lt $Count; $i++) {
    $x = $rng.Next(0, $Width)
    $y = $rng.Next(0, $Height)
    $r = $rng.Next(1, 4)
    $alpha = $rng.Next(40, 180)
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb($alpha, $base.R, $base.G, $base.B))
    $G.FillEllipse($brush, $x, $y, $r, $r)
    $brush.Dispose()
  }
}

function Add-Mist {
  param($G, [int]$Width, [int]$Height, [int]$Seed, [string]$Color)

  $rng = New-Object System.Random $Seed
  $base = [System.Drawing.ColorTranslator]::FromHtml($Color)
  for ($i = 0; $i -lt 32; $i++) {
    $x = $rng.Next(-200, $Width)
    $y = $rng.Next(0, $Height)
    $w = $rng.Next(180, 620)
    $h = $rng.Next(28, 90)
    $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb($rng.Next(12, 48), $base.R, $base.G, $base.B))
    $G.FillEllipse($brush, $x, $y, $w, $h)
    $brush.Dispose()
  }
}

function Add-MagicCircle {
  param($G, [int]$Cx, [int]$Cy, [int]$Radius, [int]$Alpha)

  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb($Alpha, 153, 226, 255), 3)
  $thin = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb([Math]::Max(30, $Alpha / 2), 210, 247, 255), 1)
  for ($scale = 1.0; $scale -ge 0.42; $scale -= 0.22) {
    $r = [int]($Radius * $scale)
    $G.DrawEllipse($pen, $Cx - $r, $Cy - $r, $r * 2, $r * 2)
  }
  $points = @()
  for ($i = 0; $i -lt 10; $i++) {
    $angle = ([Math]::PI * 2 * $i / 10) - [Math]::PI / 2
    $points += ,(New-Object System.Drawing.PointF (($Cx + [Math]::Cos($angle) * $Radius * 0.9), ($Cy + [Math]::Sin($angle) * $Radius * 0.9)))
  }
  for ($i = 0; $i -lt $points.Count; $i++) {
    $G.DrawLine($thin, $points[$i], $points[($i + 3) % $points.Count])
  }
  $pen.Dispose()
  $thin.Dispose()
}

function Add-RoxySilhouette {
  param($G, [int]$X, [int]$Y, [double]$Scale, [switch]$FacingLeft)

  $ink = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(238, 20, 32, 49))
  $blue = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(240, 72, 157, 194))
  $rim = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(180, 182, 239, 255), [Math]::Max(2, [int](3 * $Scale)))
  $sx = $Scale

  $G.FillEllipse($blue, $X - 42 * $sx, $Y - 210 * $sx, 84 * $sx, 86 * $sx)
  $G.FillEllipse($ink, $X - 28 * $sx, $Y - 188 * $sx, 56 * $sx, 62 * $sx)
  $G.FillPolygon($blue, @(
    (New-Object System.Drawing.PointF ($X - 64 * $sx), ($Y - 170 * $sx)),
    (New-Object System.Drawing.PointF ($X + 60 * $sx), ($Y - 168 * $sx)),
    (New-Object System.Drawing.PointF ($X + 34 * $sx), ($Y - 90 * $sx)),
    (New-Object System.Drawing.PointF ($X - 52 * $sx), ($Y - 82 * $sx))
  ))
  $G.FillPolygon($ink, @(
    (New-Object System.Drawing.PointF ($X - 30 * $sx), ($Y - 128 * $sx)),
    (New-Object System.Drawing.PointF ($X + 36 * $sx), ($Y - 126 * $sx)),
    (New-Object System.Drawing.PointF ($X + 62 * $sx), ($Y + 40 * $sx)),
    (New-Object System.Drawing.PointF ($X - 70 * $sx), ($Y + 48 * $sx))
  ))
  $G.DrawLine($rim, $X + 70 * $sx, $Y - 150 * $sx, $X + 92 * $sx, $Y + 58 * $sx)
  $G.FillRectangle($ink, $X + 82 * $sx, $Y - 160 * $sx, 18 * $sx, 220 * $sx)
  $G.FillEllipse($blue, $X + 64 * $sx, $Y - 184 * $sx, 56 * $sx, 34 * $sx)

  $ink.Dispose()
  $blue.Dispose()
  $rim.Dispose()
}

function Add-ChildSilhouette {
  param($G, [int]$X, [int]$Y, [double]$Scale)

  $ink = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(228, 27, 35, 44))
  $hair = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(230, 205, 151, 95))
  $sx = $Scale
  $G.FillEllipse($hair, $X - 28 * $sx, $Y - 112 * $sx, 56 * $sx, 52 * $sx)
  $G.FillEllipse($ink, $X - 20 * $sx, $Y - 98 * $sx, 40 * $sx, 42 * $sx)
  $G.FillPolygon($ink, @(
    (New-Object System.Drawing.PointF ($X - 34 * $sx), ($Y - 62 * $sx)),
    (New-Object System.Drawing.PointF ($X + 32 * $sx), ($Y - 62 * $sx)),
    (New-Object System.Drawing.PointF ($X + 46 * $sx), ($Y + 52 * $sx)),
    (New-Object System.Drawing.PointF ($X - 42 * $sx), ($Y + 50 * $sx))
  ))
  $ink.Dispose()
  $hair.Dispose()
}

function Add-Mountains {
  param($G, [int]$Width, [int]$BaseY, [string]$Color, [int]$Alpha)

  $brush = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb($Alpha, ([System.Drawing.ColorTranslator]::FromHtml($Color)).R, ([System.Drawing.ColorTranslator]::FromHtml($Color)).G, ([System.Drawing.ColorTranslator]::FromHtml($Color)).B))
  $G.FillPolygon($brush, @(
    (New-Object System.Drawing.Point 0, $BaseY),
    (New-Object System.Drawing.Point 260, ($BaseY - 210)),
    (New-Object System.Drawing.Point 520, $BaseY),
    (New-Object System.Drawing.Point 780, ($BaseY - 260)),
    (New-Object System.Drawing.Point 1120, $BaseY),
    (New-Object System.Drawing.Point 1420, ($BaseY - 190)),
    (New-Object System.Drawing.Point $Width, $BaseY),
    (New-Object System.Drawing.Point $Width, 1080),
    (New-Object System.Drawing.Point 0, 1080)
  ))
  $brush.Dispose()
}

function New-Hero {
  $c = New-Canvas 1920 1080 "#071321" "#1d4660"
  $g = $c.Graphics
  Add-Stars $g 1920 1080 480 11 "#bdefff"
  Add-Mist $g 1920 1080 21 "#83dfff"
  Add-MagicCircle $g 1260 510 330 135
  Add-MagicCircle $g 1345 520 220 95
  Add-RoxySilhouette $g 1220 760 1.55
  $water = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(82, 45, 142, 172))
  for ($i = 0; $i -lt 10; $i++) { $g.FillEllipse($water, 820 + $i * 70, 780 + ($i % 2) * 16, 310, 48) }
  $water.Dispose()
  Save-Canvas $c "hero-water-mirror.png"
}

function New-Spring {
  $c = New-Canvas 1920 1080 "#d9f4ff" "#8ec7aa"
  $g = $c.Graphics
  Add-Mountains $g 1920 700 "#7ca6a5" 120
  Add-Mist $g 1920 1080 31 "#ffffff"
  $road = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(210, 203, 179, 129))
  $g.FillPolygon($road, @(
    (New-Object System.Drawing.Point 620, 1080),
    (New-Object System.Drawing.Point 1020, 1080),
    (New-Object System.Drawing.Point 915, 520),
    (New-Object System.Drawing.Point 740, 520)
  ))
  $road.Dispose()
  $grass = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(190, 92, 152, 101))
  for ($i = 0; $i -lt 18; $i++) { $g.FillEllipse($grass, -80 + $i * 120, 740 + (($i * 31) % 120), 190, 70) }
  $grass.Dispose()
  $house = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(230, 100, 75, 58))
  $roof = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(235, 64, 49, 45))
  $g.FillRectangle($house, 180, 565, 300, 235)
  $g.FillPolygon($roof, @((New-Object System.Drawing.Point 130, 565), (New-Object System.Drawing.Point 330, 410), (New-Object System.Drawing.Point 525, 565)))
  $house.Dispose()
  $roof.Dispose()
  Add-RoxySilhouette $g 1015 810 0.82
  Add-ChildSilhouette $g 870 842 0.92
  Save-Canvas $c "spring-first-step.png"
}

function New-Summer {
  $c = New-Canvas 1920 1080 "#244066" "#f0c877"
  $g = $c.Graphics
  Add-Mountains $g 1920 760 "#24465a" 190
  Add-Mist $g 1920 1080 41 "#ffd989"
  Add-MagicCircle $g 520 460 230 90
  $river = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(120, 83, 192, 224))
  $g.FillPolygon($river, @((New-Object System.Drawing.Point 0, 900), (New-Object System.Drawing.Point 1920, 760), (New-Object System.Drawing.Point 1920, 1080), (New-Object System.Drawing.Point 0, 1080)))
  $river.Dispose()
  Add-RoxySilhouette $g 560 760 1.05
  Save-Canvas $c "summer-journey.png"
}

function New-Autumn {
  $c = New-Canvas 1920 1080 "#10192b" "#7d4732"
  $g = $c.Graphics
  Add-Stars $g 1920 1080 180 51 "#ffe3a6"
  Add-Mist $g 1920 1080 52 "#f2b46a"
  $linePen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(140, 255, 212, 132), 3)
  for ($i = 0; $i -lt 12; $i++) {
    $x1 = 160 + (($i * 137) % 1460)
    $y1 = 230 + (($i * 83) % 560)
    $x2 = 240 + ((($i + 3) * 181) % 1460)
    $y2 = 240 + ((($i + 5) * 97) % 540)
    $g.DrawLine($linePen, $x1, $y1, $x2, $y2)
    $g.FillEllipse((New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(180, 245, 189, 93))), $x1 - 9, $y1 - 9, 18, 18)
  }
  $linePen.Dispose()
  $leaf = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(170, 220, 112, 54))
  for ($i = 0; $i -lt 70; $i++) { $g.FillEllipse($leaf, (($i * 97) % 1920), (($i * 57) % 1080), 18, 8) }
  $leaf.Dispose()
  Save-Canvas $c "autumn-search-map.png"
}

function New-Winter {
  $c = New-Canvas 1920 1080 "#04070e" "#122943"
  $g = $c.Graphics
  Add-Stars $g 1920 1080 250 61 "#9fe8ff"
  $wall = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(180, 18, 30, 45))
  for ($i = 0; $i -lt 12; $i++) {
    $g.FillPolygon($wall, @(
      (New-Object System.Drawing.Point ($i * 180 - 80), 0),
      (New-Object System.Drawing.Point ($i * 180 + 80), 0),
      (New-Object System.Drawing.Point ($i * 180 + 20), 1080),
      (New-Object System.Drawing.Point ($i * 180 - 150), 1080)
    ))
  }
  $wall.Dispose()
  $beam = New-Object System.Drawing.Drawing2D.GraphicsPath
  $beam.AddPolygon(@((New-Object System.Drawing.Point 1120, 0), (New-Object System.Drawing.Point 1510, 0), (New-Object System.Drawing.Point 1030, 1080), (New-Object System.Drawing.Point 730, 1080)))
  $beamBrush = New-Object System.Drawing.Drawing2D.PathGradientBrush $beam
  $beamBrush.CenterColor = [System.Drawing.Color]::FromArgb(105, 107, 222, 255)
  $beamBrush.SurroundColors = @([System.Drawing.Color]::FromArgb(0, 107, 222, 255))
  $g.FillPath($beamBrush, $beam)
  $beamBrush.Dispose()
  $beam.Dispose()
  Add-RoxySilhouette $g 850 850 1.05
  Save-Canvas $c "winter-labyrinth.png"
}

function New-Relationship {
  $c = New-Canvas 1920 1080 "#091326" "#26395c"
  $g = $c.Graphics
  Add-Stars $g 1920 1080 420 71 "#c7e8ff"
  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(145, 164, 222, 255), 2)
  $nodes = @(
    @(960, 520, 72),
    @(520, 290, 42),
    @(1340, 300, 44),
    @(430, 730, 38),
    @(1420, 760, 40),
    @(960, 170, 36)
  )
  foreach ($n in $nodes) {
    $g.DrawLine($pen, 960, 520, $n[0], $n[1])
  }
  foreach ($n in $nodes) {
    $b = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(180, 80, 179, 218))
    $g.FillEllipse($b, $n[0] - $n[2], $n[1] - $n[2], $n[2] * 2, $n[2] * 2)
    $b.Dispose()
  }
  $pen.Dispose()
  Save-Canvas $c "relationship-starmap.png"
}

function New-Contribution {
  $c = New-Canvas 1920 1080 "#14202b" "#42616a"
  $g = $c.Graphics
  Add-Mist $g 1920 1080 81 "#d7f7ff"
  Add-MagicCircle $g 450 560 270 110
  Add-MagicCircle $g 960 500 340 76
  Add-MagicCircle $g 1480 590 250 105
  $pen = [System.Drawing.Pen]::new([System.Drawing.Color]::FromArgb(160, 213, 250, 255), 2)
  for ($i = 0; $i -lt 8; $i++) { $g.DrawLine($pen, 280 + $i * 190, 230, 220 + $i * 190, 860) }
  $pen.Dispose()
  Save-Canvas $c "contribution-watercraft.png"
}

function New-Finale {
  $c = New-Canvas 1920 1080 "#050915" "#102733"
  $g = $c.Graphics
  Add-Stars $g 1920 1080 620 91 "#e4f9ff"
  Add-MagicCircle $g 960 610 390 125
  $water = New-Object System.Drawing.SolidBrush ([System.Drawing.Color]::FromArgb(80, 64, 181, 211))
  for ($i = 0; $i -lt 12; $i++) { $g.FillEllipse($water, 260 + $i * 120, 770 + (($i * 29) % 50), 360, 40) }
  $water.Dispose()
  Add-RoxySilhouette $g 960 760 1.2
  Save-Canvas $c "finale-still-water.png"
}

New-Hero
New-Spring
New-Summer
New-Autumn
New-Winter
New-Relationship
New-Contribution
New-Finale

Write-Output "Generated visual storytelling assets in $out"
