$files = Get-ChildItem -LiteralPath "C:\Users\Diego\Documents\Proyectos reales\Theotrolevel\barberia-api\src\main\java\com\otrolevel\barberia" -Filter *.java
foreach($f in $files){
  $bytes = [System.IO.File]::ReadAllBytes($f.FullName)
  if($bytes.Length -ge 3 -and $bytes[0] -eq 0xEF -and $bytes[1] -eq 0xBB -and $bytes[2] -eq 0xBF){
    $new = New-Object byte[] ($bytes.Length - 3)
    [Array]::Copy($bytes,3,$new,0,$new.Length)
    [System.IO.File]::WriteAllBytes($f.FullName,$new)
    Write-Output ("fixed " + $f.Name)
  }
}
