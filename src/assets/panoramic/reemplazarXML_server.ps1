Write-Host "Script para reemplazar texto en los xml"
$replace = '"%$server%panos/';
Get-ChildItem 'xml\*.xml' -Recurse | ForEach {
(Get-Content $_|
ForEach {
$_ -replace '"../panos/', $replace })  | Set-Content $_}
echo "Realizado"
