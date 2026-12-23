param(
    [Parameter(Mandatory=$true)][string]$SourcePng,
    [Parameter(Mandatory=$true)][string]$OutputIco
)
$ErrorActionPreference = "Stop"
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Image]::FromFile((Resolve-Path $SourcePng))
try {
    $bmp = [System.Drawing.Bitmap]::new(256,256)
    try {
        $graphics = [System.Drawing.Graphics]::FromImage($bmp)
        try {
            $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
            $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
            $graphics.Clear([System.Drawing.Color]::Transparent)
            $graphics.DrawImage($src,0,0,256,256)
        } finally { $graphics.Dispose() }
        $stream = [System.IO.MemoryStream]::new()
        try {
            $bmp.Save($stream,[System.Drawing.Imaging.ImageFormat]::Png)
            $bytes = $stream.ToArray()
            $parent = Split-Path -Parent $OutputIco
            if ($parent) { New-Item -Force -ItemType Directory -Path $parent | Out-Null }
            $out = [System.IO.File]::Open($OutputIco,[System.IO.FileMode]::Create)
            try {
                $writer = [System.IO.BinaryWriter]::new($out)
                try {
                    $writer.Write([uint16]0)
                    $writer.Write([uint16]1)
                    $writer.Write([uint16]1)
                    $writer.Write([byte]0)
                    $writer.Write([byte]0)
                    $writer.Write([byte]0)
                    $writer.Write([byte]0)
                    $writer.Write([uint16]1)
                    $writer.Write([uint16]32)
                    $writer.Write([uint32]$bytes.Length)
                    $writer.Write([uint32]22)
                    $writer.Write($bytes)
                } finally { $writer.Dispose() }
            } finally { $out.Dispose() }
        } finally { $stream.Dispose() }
    } finally { $bmp.Dispose() }
} finally { $src.Dispose() }
Write-Host "Generated ICO from Sovereign game logo: $OutputIco"
