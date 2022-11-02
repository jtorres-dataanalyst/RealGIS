Write-Host "Script para reemplazar texto en los xml"
$replace = '<include url="../plugins/autogarrows/autogarrows.xml" />' + "`n" + '<include url="../plugins/autogarrows/autogarrows_settings.xml" />' + "`n" + '</krpano>';
Get-ChildItem 'xml\*.xml' -Recurse | ForEach {
(Get-Content $_|
ForEach {
$_ -replace '</krpano>', $replace })  | Set-Content $_}
echo "Realizado"
