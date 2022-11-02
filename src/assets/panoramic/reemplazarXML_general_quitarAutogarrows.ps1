Write-Host "Script para reemplazar texto en los xml"
$replace = "`r";
Get-ChildItem 'xml\*.xml' -Recurse | ForEach {
(Get-Content $_|
ForEach {
$_ -replace '`r', $replace })  | Set-Content $_}
echo "Realizado"
