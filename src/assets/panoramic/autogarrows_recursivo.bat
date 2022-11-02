@ECHO OFF 
echo Script para crear los xmls de los hotspots de todos los recorridos con AutoGarrows
echo Asegurese que este script se este ejecutando desde la carpeta panoramic
MD plugins\autogarrows\xml
FOR %%F IN (xml\*.xml) DO (
"plugins\autogarrows\autogarrows" --noenter "%%~fF"
copy plugins\autogarrows\autogarrows.xml plugins\autogarrows\xml\%%~nF.xml
)
pause
