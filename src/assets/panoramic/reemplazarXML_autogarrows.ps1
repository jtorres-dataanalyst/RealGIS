Write-Host "Script para reemplazar texto en los xml"

Get-ChildItem 'xml\*.xml' -Recurse | ForEach {
$file = $_.Name;
$replace = '<include url="../plugins/autogarrows/xml/' + $file +'" />' + "`n" + '</krpano>';
(Get-Content $_|
ForEach {
$_ -replace '</krpano>', $replace })  | Set-Content $_}
echo "Realizado"
