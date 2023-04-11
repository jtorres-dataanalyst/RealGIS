import { Injectable, OnInit } from '@angular/core';
import CIMSymbol from '@arcgis/core/symbols/CIMSymbol';

@Injectable({
    providedIn: 'root',
})
export class MapSymbolos {
    rurales: any;
    industriales: any;
    construccion: any;
    distribucion: any;
    tiendas: any;
    transporte: any;
    hoteleria: any;
    comunicaciones: any;
    financieras: any;
    servicioTecnico: any;
    talleres: any;
    estatales: any;
    comidas: any;
    aducacion: any;
    educacion: any;
    salud: any;
    culturales: any;
    serviciosGenerales: any;
    defaultIcon: any;


    constructor() { }
    OnInit() {
    }
    elements() {
        return {
            rurales: { '0110': ['Cultivos agrícolas transitorios', [39, 33, 59, 255]], '0111': ['Cultivo de cereales (excepto arroz), legumbres y semillas oleaginosas', [197, 24, 190, 255]], '0112': ['Cultivo de arroz', [239, 140, 17, 255]], '0113': ['Cultivo de hortalizas, raíces y tubérculos', [187, 28, 8, 255]], '0114': ['Cultivo de tabaco', [115, 81, 9, 255]], '0115': ['Cultivo de plantas textiles', [201, 201, 185, 255]], '0119': ['Otros cultivos transitorios n.c.p.', [75, 33, 122, 255]], '0120': ['Cultivos agrícolas permanentes', [164, 250, 74, 255]], '0121': ['Cultivo de frutas tropicales y subtropicales', [13, 151, 49, 255]], '0122': ['Cultivo de plátano y banano', [60, 254, 236, 255]], '0123': ['Cultivo de café', [138, 28, 209, 255]], '0124': ['Cultivo de caña de azúcar', [104, 185, 104, 255]], '0125': ['Cultivo de flor de corte', [90, 186, 162, 255]], '0126': ['Cultivo de palma para aceite (palma africana) y otros frutos oleaginosos', [147, 75, 18, 255]], '0127': ['Cultivo de plantas con las que se preparan bebidas', [32, 119, 90, 255]], '0128': ['Cultivo de especias y de plantas aromáticas y medicinales', [53, 197, 38, 255]], '0129': ['Otros cultivos permanentes n.c.p.', [87, 98, 178, 255]], '0130': ['Propagación de plantas (actividades de los viveros, excepto viveros forestales)', [29, 77, 97, 255]], '0140': ['Ganadería', [228, 187, 202, 255]], '0141': ['Cría de ganado bovino y bufalino', [107, 196, 162, 255]], '0142': ['Cría de caballos y otros equinos', [80, 235, 205, 255]], '0143': ['Cría de ovejas y cabras', [212, 64, 4, 255]], '0144': ['Cría de ganado porcino', [186, 144, 159, 255]], '0145': ['Cría de aves de corral', [50, 144, 218, 255]], '0149': ['Cría de otros animales n.c.p.', [12, 144, 163, 255]], '0150': ['Explotación mixta (agrícola y pecuaria)', [184, 169, 193, 255]], '0160': ['Actividades de apoyo a la agricultura y la ganadería, y actividades posteriores a la cosecha', [123, 219, 233, 255]], '0161': ['Actividades de apoyo a la agricultura', [186, 36, 175, 255]], '0162': ['Actividades de apoyo a la ganadería', [105, 86, 40, 255]], '0163': ['Actividades posteriores a la cosecha', [205, 37, 207, 255]], '0164': ['Tratamiento de semillas para propagación', [88, 101, 244, 255]], '0170': ['Caza ordinaria y mediante trampas y actividades de servicios conexas', [87, 154, 160, 255]], '0210': ['Silvicultura y otras actividades forestales', [215, 31, 175, 255]], '0220': ['Extracción de madera', [76, 41, 248, 255]], '0230': ['Recolección de productos forestales diferentes a la madera', [75, 143, 46, 255]], '0240': ['Servicios de apoyo a la silvicultura', [171, 233, 11, 255]], '0310': ['Pesca', [78, 125, 120, 255]], '0311': ['Pesca marítima', [58, 11, 8, 255]], '0312': ['Pesca de agua dulce', [84, 150, 32, 255]], '0320': ['Acuicultura', [12, 83, 107, 255]], '0321': ['Acuicultura marítima', [153, 187, 194, 255]], '0322': ['Acuicultura de agua dulce', [220, 113, 59, 255]], '0510': ['Extracción de hulla (carbón de piedra)', [235, 3, 23, 255]], '0520': ['Extracción de carbón lignito', [94, 228, 11, 255]], '0610': ['Extracción de petróleo crudo', [127, 210, 253, 255]], '0620': ['Extracción de gas natural', [232, 201, 168, 255]], '0710': ['Extracción de minerales de hierro', [43, 143, 189, 255]], '0720': ['Extracción de minerales metalíferos no ferrosos', [125, 224, 63, 255]], '0721': ['Extracción de minerales de uranio y de torio', [1, 239, 243, 255]], '0722': ['Extracción de oro y otros metales preciosos', [142, 44, 91, 255]], '0723': ['Extracción de minerales de níquel', [237, 180, 211, 255]], '0729': ['Extracción de otros minerales metalíferos no ferrosos n.c.p.', [105, 27, 42, 255]], '0810': ['Extracción de piedra, arena, arcillas, cal, yeso, caolín, bentonitas y similares', [55, 55, 69, 255]], '0811': ['Extracción de piedra, arena, arcillas comunes, yeso y anhidrita', [220, 236, 15, 255]], '0812': ['Extracción de arcillas de uso industrial, caliza, caolín y bentonitas', [96, 82, 243, 255]], '0820': ['Extracción de esmeraldas, piedras preciosas y semipreciosas', [30, 126, 53, 255]], '0890': ['Extracción de otros minerales no metálicos n.c.p.', [48, 46, 222, 255]], '0891': ['Extracción de minerales para la fabricación de abonos y productos químicos', [136, 213, 252, 255]], '0892': ['Extracción de halita (sal)', [93, 66, 140, 255]], '0899': ['Extracción de otros minerales no metálicos n.c.p.', [18, 171, 237, 255]], '0910': ['Actividades de apoyo para la extracción de petróleo y de gas natural', [207, 54, 58, 255]], '0990': ['Actividades de apoyo para otras actividades de explotación de minas y canteras', [197, 63, 228, 255]], '1010': ['Procesamiento y conservación de carne, pescado, crustáceos y moluscos', [25, 90, 196, 255]], '1011': ['Procesamiento y conservación de carne y productos cárnicos', [53, 161, 176, 255]], '1012': ['Procesamiento y conservación de pescados, crustáceos y moluscos', [134, 128, 33, 255]], '1020': ['Procesamiento y conservación de frutas, legumbres, hortalizas y tubérculos', [71, 220, 105, 255]], '1030': ['Elaboración de aceites y grasas de origen vegetal y animal', [113, 211, 101, 255]], '1040': ['Elaboración de productos lácteos', [59, 138, 137, 255]], '1050': ['Elaboración de productos de molinería, almidones y productos derivados del almidón', [30, 65, 153, 255]], '1051': ['Elaboración de productos de molinería', [238, 232, 28, 255]], '1052': ['Elaboración de almidones y productos derivados del almidón', [246, 35, 133, 255]], '1060': ['Elaboración de productos de café', [241, 46, 38, 255]], '1061': ['Trilla de café', [27, 177, 244, 255]], '1062': ['Descafeinado, tostión y molienda del café', [147, 48, 166, 255]], '1063': ['Otros derivados del café', [240, 168, 104, 255]] }//{'0110':[ 'Cultivos agrícolas transitorios',[39,33,59,225]] ,'0111':[ 'Cultivo de cereales (excepto arroz), legumbres y semillas oleaginosas',[197,24,190,17]] ,'0112':[ 'Cultivo de arroz',[239,140,17,117]] ,'0113':[ 'Cultivo de hortalizas, raíces y tubérculos',[187,28,8,163]] ,'0114':[ 'Cultivo de tabaco',[115,81,9,145]] ,'0115':[ 'Cultivo de plantas textiles',[201,201,185,142]] ,'0119':[ 'Otros cultivos transitorios n.c.p.',[75,33,122,212]] ,'0120':[ 'Cultivos agrícolas permanentes',[164,250,74,88]] ,'0121':[ 'Cultivo de frutas tropicales y subtropicales',[13,151,49,94]] ,'0122':[ 'Cultivo de plátano y banano',[60,254,236,213]] ,'0123':[ 'Cultivo de café',[138,28,209,254]] ,'0124':[ 'Cultivo de caña de azúcar',[104,185,104,12]] ,'0125':[ 'Cultivo de flor de corte',[90,186,162,198]] ,'0126':[ 'Cultivo de palma para aceite (palma africana) y otros frutos oleaginosos',[147,75,18,180]] ,'0127':[ 'Cultivo de plantas con las que se preparan bebidas',[32,119,90,13]] ,'0128':[ 'Cultivo de especias y de plantas aromáticas y medicinales',[53,197,38,45]] ,'0129':[ 'Otros cultivos permanentes n.c.p.',[87,98,178,22]] ,'0130':[ 'Propagación de plantas (actividades de los viveros, excepto viveros forestales)',[29,77,97,140]] ,'0140':[ 'Ganadería',[228,187,202,25]] ,'0141':[ 'Cría de ganado bovino y bufalino',[107,196,162,157]] ,'0142':[ 'Cría de caballos y otros equinos',[80,235,205,209]] ,'0143':[ 'Cría de ovejas y cabras',[212,64,4,169]] ,'0144':[ 'Cría de ganado porcino',[186,144,159,99]] ,'0145':[ 'Cría de aves de corral',[50,144,218,109]] ,'0149':[ 'Cría de otros animales n.c.p.',[12,144,163,199]] ,'0150':[ 'Explotación mixta (agrícola y pecuaria)',[184,169,193,7]] ,'0160':[ 'Actividades de apoyo a la agricultura y la ganadería, y actividades posteriores a la cosecha',[123,219,233,170]] ,'0161':[ 'Actividades de apoyo a la agricultura',[186,36,175,177]] ,'0162':[ 'Actividades de apoyo a la ganadería',[105,86,40,113]] ,'0163':[ 'Actividades posteriores a la cosecha',[205,37,207,95]] ,'0164':[ 'Tratamiento de semillas para propagación',[88,101,244,51]] ,'0170':[ 'Caza ordinaria y mediante trampas y actividades de servicios conexas',[87,154,160,183]] ,'0210':[ 'Silvicultura y otras actividades forestales',[215,31,175,110]] ,'0220':[ 'Extracción de madera',[76,41,248,24]] ,'0230':[ 'Recolección de productos forestales diferentes a la madera',[75,143,46,200]] ,'0240':[ 'Servicios de apoyo a la silvicultura',[171,233,11,34]] ,'0310':[ 'Pesca',[78,125,120,167]] ,'0311':[ 'Pesca marítima',[58,11,8,52]] ,'0312':[ 'Pesca de agua dulce',[84,150,32,63]] ,'0320':[ 'Acuicultura',[12,83,107,54]] ,'0321':[ 'Acuicultura marítima',[153,187,194,98]] ,'0322':[ 'Acuicultura de agua dulce',[220,113,59,214]] ,'0510':[ 'Extracción de hulla (carbón de piedra)',[235,3,23,88]] ,'0520':[ 'Extracción de carbón lignito',[94,228,11,95]] ,'0610':[ 'Extracción de petróleo crudo',[127,210,253,211]] ,'0620':[ 'Extracción de gas natural',[232,201,168,48]] ,'0710':[ 'Extracción de minerales de hierro',[43,143,189,23]] ,'0720':[ 'Extracción de minerales metalíferos no ferrosos',[125,224,63,151]] ,'0721':[ 'Extracción de minerales de uranio y de torio',[1,239,243,44]] ,'0722':[ 'Extracción de oro y otros metales preciosos',[142,44,91,1]] ,'0723':[ 'Extracción de minerales de níquel',[237,180,211,223]] ,'0729':[ 'Extracción de otros minerales metalíferos no ferrosos n.c.p.',[105,27,42,128]] ,'0810':[ 'Extracción de piedra, arena, arcillas, cal, yeso, caolín, bentonitas y similares',[55,55,69,199]] ,'0811':[ 'Extracción de piedra, arena, arcillas comunes, yeso y anhidrita',[220,236,15,74]] ,'0812':[ 'Extracción de arcillas de uso industrial, caliza, caolín y bentonitas',[96,82,243,109]] ,'0820':[ 'Extracción de esmeraldas, piedras preciosas y semipreciosas',[30,126,53,155]] ,'0890':[ 'Extracción de otros minerales no metálicos n.c.p.',[48,46,222,144]] ,'0891':[ 'Extracción de minerales para la fabricación de abonos y productos químicos',[136,213,252,46]] ,'0892':[ 'Extracción de halita (sal)',[93,66,140,230]] ,'0899':[ 'Extracción de otros minerales no metálicos n.c.p.',[18,171,237,60]] ,'0910':[ 'Actividades de apoyo para la extracción de petróleo y de gas natural',[207,54,58,100]] ,'0990':[ 'Actividades de apoyo para otras actividades de explotación de minas y canteras',[197,63,228,69]] ,'1010':[ 'Procesamiento y conservación de carne, pescado, crustáceos y moluscos',[25,90,196,210]] ,'1011':[ 'Procesamiento y conservación de carne y productos cárnicos',[53,161,176,223]] ,'1012':[ 'Procesamiento y conservación de pescados, crustáceos y moluscos',[134,128,33,52]] ,'1020':[ 'Procesamiento y conservación de frutas, legumbres, hortalizas y tubérculos',[71,220,105,4]] ,'1030':[ 'Elaboración de aceites y grasas de origen vegetal y animal',[113,211,101,95]] ,'1040':[ 'Elaboración de productos lácteos',[59,138,137,72]] ,'1050':[ 'Elaboración de productos de molinería, almidones y productos derivados del almidón',[30,65,153,168]] ,'1051':[ 'Elaboración de productos de molinería',[238,232,28,135]] ,'1052':[ 'Elaboración de almidones y productos derivados del almidón',[246,35,133,113]] ,'1060':[ 'Elaboración de productos de café',[241,46,38,138]] ,'1061':[ 'Trilla de café',[27,177,244,115]] ,'1062':[ 'Descafeinado, tostión y molienda del café',[147,48,166,48]] ,'1063':[ 'Otros derivados del café',[240,168,104,18]] }
            , industriales: { '1070': ['Elaboración de azúcar y panela', [147, 177, 122, 126]], 1071: ['Elaboración y refinación de azúcar', [171, 162, 50, 124]], 1072: ['Elaboración de panela', [79, 100, 113, 163]], 1080: ['Elaboración de otros productos alimenticios', [175, 133, 65, 182]], 1081: ['Elaboración de productos de panadería', [131, 178, 197, 89]], 1082: ['Elaboración de cacao, chocolate y productos de confitería', [88, 93, 155, 214]], 1083: ['Elaboración de macarrones, fideos, alcuzcuz y productos farináceos similares', [31, 35, 232, 39]], 1084: ['Elaboración de comidas y platos preparados', [187, 51, 166, 4]], 1089: ['Elaboración de otros productos alimenticios n.c.p.', [43, 233, 124, 17]], 1090: ['Elaboración de alimentos preparados para animales', [215, 208, 25, 105]], 1100: ['Elaboración de bebidas', [11, 172, 189, 138]], 1101: ['Destilación, rectificación y mezcla de bebidas alcohólicas', [11, 190, 137, 146]], 1102: ['Elaboración de bebidas fermentadas no destiladas', [50, 216, 77, 194]], 1103: ['Producción de malta, elaboración de cervezas y otras bebidas malteadas', [90, 206, 101, 96]], 1104: ['Elaboración de bebidas no alcohólicas, producción de aguas minerales y otras aguas embotelladas', [142, 21, 80, 39]], 1200: ['Elaboración de productos de tabaco', [144, 144, 230, 168]], 1310: ['Preparación, hilatura, tejeduría y acabado de productos textiles', [248, 236, 83, 188]], 1311: ['Preparación e hilatura de fibras textiles', [197, 85, 96, 159]], 1312: ['Tejeduría de productos textiles', [244, 7, 94, 123]], 1313: ['Acabado de productos textiles', [129, 59, 161, 241]], 1390: ['Fabricación de otros productos textiles', [230, 209, 62, 208]], 1391: ['Fabricación de tejidos de punto y ganchillo', [198, 130, 186, 204]], 1392: ['Confección de artículos con materiales textiles, excepto prendas de vestir', [37, 184, 34, 83]], 1393: ['Fabricación de tapetes y alfombras para pisos', [189, 117, 168, 73]], 1394: ['Fabricación de cuerdas, cordeles, cables, bramantes y redes', [177, 60, 134, 83]], 1399: ['Fabricación de otros artículos textiles n.c.p.', [71, 226, 229, 39]], 1410: ['Confección de prendas de vestir, excepto prendas de piel', [13, 240, 38, 34]], 1420: ['Fabricación de artículos de piel', [225, 235, 102, 153]], 1430: ['Fabricación de artículos de punto y ganchillo', [123, 253, 214, 85]], 1510: ['Curtido y recurtido de cueros; fabricación de artículos de viaje, bolsos de mano y artículos similares, y fabricación de artículos de talabartería y guarnicionería; adobo y teñido de pieles', [203, 182, 59, 223]], 1511: ['Curtido y recurtido de cueros; recurtido y teñido de pieles', [29, 82, 171, 117]], 1512: ['Fabricación de artículos de viaje, bolsos de mano y artículos similares elaborados en cuero, y fabricación de artículos de talabartería y guarnicionería', [189, 125, 237, 43]], 1513: ['Fabricación de artículos de viaje, bolsos de mano y artículos similares; artículos de talabartería y guarnicionería elaborados en otros materiales', [51, 166, 164, 235]], 1520: ['Fabricación de calzado', [72, 231, 2, 68]], 1521: ['Fabricación de calzado de cuero y piel, con cualquier tipo de suela', [158, 237, 54, 202]], 1522: ['Fabricación de otros tipos de calzado, excepto calzado de cuero y piel', [64, 252, 57, 253]], 1523: ['Fabricación de partes del calzado', [132, 57, 67, 18]], 1610: ['Aserrado, acepillado e impregnación de la madera', [113, 158, 129, 212]], 1620: ['Fabricación de hojas de madera para enchapado; fabricación de tableros contrachapados, tableros laminados, tableros de partículas y otros tableros y paneles', [22, 48, 185, 195]], 1630: ['Fabricación de partes y piezas de madera, de carpintería y ebanistería para la construcción', [11, 146, 12, 10]], 1640: ['Fabricación de recipientes de madera', [160, 96, 78, 199]], 1690: ['Fabricación de otros productos de madera; fabricación de artículos de corcho, cestería y espartería', [117, 200, 157, 243]], 1700: ['Fabricación de papel, cartón y productos de papel y cartón', [113, 15, 230, 63]], 1701: ['Fabricación de pulpas (pastas) celulósicas; papel y cartón', [34, 42, 40, 71]], 1702: ['Fabricación de papel y cartón ondulado (corrugado); fabricación de envases, empaques y de embalajes de papel y cartón', [165, 178, 146, 171]], 1709: ['Fabricación de otros artículos de papel y cartón', [162, 96, 241, 52]], 1810: ['Actividades de impresión y actividades de servicios relacionados con la impresión', [9, 36, 207, 154]], 1811: ['Actividades de impresión', [180, 97, 7, 252]], 1812: ['Actividades de servicios relacionados con la impresión', [39, 157, 150, 118]], 1820: ['Producción de copias a partir de grabaciones originales', [95, 225, 24, 233]], 1910: ['Fabricación de productos de hornos de coque', [125, 156, 66, 117]], 1920: ['Fabricación de productos de la refinación del petróleo', [137, 221, 231, 191]], 1921: ['Fabricación de productos de la refinación del petróleo', [7, 217, 129, 27]], 1922: ['Actividad de mezcla de combustibles', [206, 141, 222, 181]], 2010: ['Fabricación de sustancias químicas básicas, abonos y compuestos inorgánicos nitrogenados, plásticos y caucho sintético en formas primarias', [93, 118, 152, 137]], 2011: ['Fabricación de sustancias y productos químicos básicos', [115, 172, 179, 72]], 2012: ['Fabricación de abonos y compuestos inorgánicos nitrogenados', [251, 168, 204, 243]], 2013: ['Fabricación de plásticos en formas primarias', [110, 97, 201, 52]], 2014: ['Fabricación de caucho sintético en formas primarias', [89, 13, 173, 84]], 2020: ['Fabricación de otros productos químicos', [72, 163, 205, 22]], 2021: ['Fabricación de plaguicidas y otros productos químicos de uso agropecuario', [124, 191, 105, 63]], 2022: ['Fabricación de pinturas, barnices y revestimientos similares, tintas para impresión y masillas', [208, 157, 183, 155]], 2023: ['Fabricación de jabones y detergentes, preparados para limpiar y pulir; perfumes y preparados de tocador', [17, 18, 89, 140]], 2029: ['Fabricación de otros productos químicos n.c.p.', [246, 198, 209, 17]], 2030: ['Fabricación de fibras sintéticas y artificiales', [22, 55, 145, 51]], 2100: ['Fabricación de productos farmacéuticos, sustancias químicas medicinales y productos botánicos de uso farmacéutico', [118, 183, 34, 59]], 2210: ['Fabricación de productos de caucho', [138, 228, 86, 142]], 2211: ['Fabricación de llantas y neumáticos de caucho', [21, 25, 102, 126]], 2212: ['Reencauche de llantas usadas', [42, 208, 89, 185]], 2219: ['Fabricación de formas básicas de caucho y otros productos de caucho n.c.p.', [55, 213, 223, 27]], 2220: ['Fabricación de productos de plástico', [166, 32, 108, 182]], 2221: ['Fabricación de formas básicas de plástico', [24, 89, 244, 248]], 2229: ['Fabricación de artículos de plástico n.c.p.', [108, 131, 79, 131]], 2310: ['Fabricación de vidrio y productos de vidrio', [141, 117, 14, 16]], 2390: ['Fabricación de productos minerales no metálicos n.c.p.', [50, 17, 69, 172]], 2391: ['Fabricación de productos refractarios', [21, 158, 99, 177]], 2392: ['Fabricación de materiales de arcilla para la construcción', [41, 56, 5, 211]], 2393: ['Fabricación de otros productos de cerámica y porcelana', [67, 29, 175, 9]], 2394: ['Fabricación de cemento, cal y yeso', [133, 175, 149, 227]], 2395: ['Fabricación de artículos de hormigón, cemento y yeso', [16, 114, 201, 191]], 2396: ['Corte, tallado y acabado de la piedra', [8, 151, 134, 248]], 2399: ['Fabricación de otros productos minerales no metálicos n.c.p.', [216, 240, 48, 115]], 2410: ['Industrias básicas de hierro y de acero', [173, 72, 2, 63]], 2420: ['Industrias básicas de metales preciosos y de metales no ferrosos', [1, 13, 174, 157]], 2421: ['Industrias básicas de metales preciosos', [163, 18, 86, 73]], 2429: ['Industrias básicas de otros metales no ferrosos', [82, 155, 117, 73]], 2430: ['Fundición de metales', [78, 5, 113, 142]], 2431: ['Fundición de hierro y de acero', [216, 112, 21, 96]], 2432: ['Fundición de metales no ferrosos', [76, 143, 92, 27]], 2510: ['Fabricación de productos metálicos para uso estructural, tanques, depósitos y generadores de vapor', [203, 214, 29, 129]], 2511: ['Fabricación de productos metálicos para uso estructural', [181, 145, 180, 98]], 2512: ['Fabricación de tanques, depósitos y recipientes de metal, excepto los utilizados para el envase o el transporte de mercancías', [73, 83, 239, 75]], 2513: ['Fabricación de generadores de vapor, excepto calderas de agua caliente para calefacción central', [44, 134, 18, 170]], 2520: ['Fabricación de armas y municiones', [11, 248, 137, 239]], 2590: ['Fabricación de otros productos elaborados de metal y actividades de servicios relacionadas con el trabajo de metales', [179, 154, 229, 1]], 2591: ['Forja, prensado, estampado y laminado de metal; pulvimetalurgia', [191, 58, 254, 190]], 2592: ['Tratamiento y revestimiento de metales; mecanizado', [106, 8, 204, 9]], 2593: ['Fabricación de artículos de cuchillería, herramientas de mano y artículos de ferretería', [199, 64, 86, 18]], 2599: ['Fabricación de otros productos elaborados de metal n.c.p.', [53, 242, 133, 19]], 2610: ['Fabricación de componentes y tableros electrónicos', [64, 88, 205, 109]], 2620: ['Fabricación de computadoras y de equipo periférico', [214, 176, 27, 93]], 2630: ['Fabricación de equipos de comunicación', [193, 48, 146, 33]], 2640: ['Fabricación de aparatos electrónicos de consumo', [246, 19, 19, 182]], 2650: ['Fabricación de equipo de medición, prueba, navegación y control; fabricación de relojes', [120, 65, 176, 14]], 2651: ['Fabricación de equipo de medición, prueba, navegación y control', [200, 112, 182, 181]], 2652: ['Fabricación de relojes', [176, 151, 218, 113]], 2660: ['Fabricación de equipo de irradiación y equipo electrónico de uso médico y terapéutico', [24, 110, 194, 27]], 2670: ['Fabricación de instrumentos ópticos y equipo fotográfico', [154, 50, 72, 111]], 2680: ['Fabricación de medios magnéticos y ópticos para almacenamiento de datos', [244, 3, 139, 67]], 2710: ['Fabricación de motores, generadores y transformadores eléctricos y de aparatos de distribución y control de la energía eléctrica', [198, 106, 78, 205]], 2711: ['Fabricación de motores, generadores y transformadores eléctricos', [39, 175, 47, 94]], 2712: ['Fabricación de aparatos de distribución y control de la energía eléctrica', [135, 54, 206, 148]], 2720: ['Fabricación de pilas, baterías y acumuladores eléctricos', [255, 147, 57, 65]], 2730: ['Fabricación de hilos y cables aislados y sus dispositivos', [197, 185, 76, 67]], 2731: ['Fabricación de hilos y cables eléctricos y de fibra óptica', [182, 27, 231, 173]], 2732: ['Fabricación de dispositivos de cableado', [231, 1, 252, 70]], 2740: ['Fabricación de equipos eléctricos de iluminación', [102, 36, 222, 88]], 2750: ['Fabricación de aparatos de uso doméstico', [82, 214, 104, 39]], 2790: ['Fabricación de otros tipos de equipo eléctrico n.c.p.', [37, 194, 97, 163]], 2810: ['Fabricación de maquinaria y equipo de uso general', [57, 51, 76, 68]], 2811: ['Fabricación de motores, turbinas, y partes para motores de combustión interna', [159, 55, 227, 218]], 2812: ['Fabricación de equipos de potencia hidráulica y neumática', [53, 111, 28, 129]], 2813: ['Fabricación de otras bombas, compresores, grifos y válvulas', [92, 244, 68, 168]], 2814: ['Fabricación de cojinetes, engranajes, trenes de engranajes y piezas de transmisión', [24, 108, 189, 45]], 2815: ['Fabricación de hornos, hogares y quemadores industriales', [81, 81, 111, 237]], 2816: ['Fabricación de equipo de elevación y manipulación', [172, 14, 194, 92]], 2817: ['Fabricación de maquinaria y equipo de oficina (excepto computadoras y equipo periférico)', [200, 113, 195, 161]], 2818: ['Fabricación de herramientas manuales con motor', [119, 123, 40, 176]], 2819: ['Fabricación de otros tipos de maquinaria y equipo de uso general n.c.p.', [195, 165, 82, 73]], 2820: ['Fabricación de maquinaria y equipo de uso especial', [142, 142, 46, 253]], 2821: ['Fabricación de maquinaria agropecuaria y forestal', [192, 249, 5, 76]], 2822: ['Fabricación de máquinas formadoras de metal y de máquinas herramienta', [1, 80, 107, 37]], 2823: ['Fabricación de maquinaria para la metalurgia', [252, 63, 254, 62]], 2824: ['Fabricación de maquinaria para explotación de minas y canteras y para obras de construcción', [34, 233, 244, 112]], 2825: ['Fabricación de maquinaria para la elaboración de alimentos, bebidas y tabaco', [166, 51, 255, 93]], 2826: ['Fabricación de maquinaria para la elaboración de productos textiles, prendas de vestir y cueros', [57, 159, 87, 113]], 2829: ['Fabricación de otros tipos de maquinaria y equipo de uso especial n.c.p.', [231, 228, 225, 247]], 2910: ['Fabricación de vehículos automotores y sus motores', [228, 22, 191, 152]], 2920: ['Fabricación de carrocerías para vehículos automotores; fabricación de remolques y semirremolques', [65, 174, 90, 22]], 2930: ['Fabricación de partes, piezas (autopartes) y accesorios (lujos) para vehículos automotores', [64, 96, 249, 40]], 3010: ['Construcción de barcos y otras embarcaciones', [150, 43, 213, 133]], 3011: ['Construcción de barcos y de estructuras flotantes', [99, 17, 192, 22]], 3012: ['Construcción de embarcaciones de recreo y deporte', [130, 111, 125, 55]], 3020: ['Fabricación de locomotoras y de material rodante para ferrocarriles', [233, 196, 174, 48]], 3030: ['Fabricación de aeronaves, naves espaciales y de maquinaria conexa', [232, 160, 244, 196]], 3040: ['Fabricación de vehículos militares de combate', [37, 55, 202, 179]], 3090: ['Fabricación de otros tipos de equipo de transporte n.c.p.', [236, 89, 45, 215]], 3091: ['Fabricación de motocicletas', [201, 87, 228, 185]], 3092: ['Fabricación de bicicletas y de sillas de ruedas para personas con discapacidad', [72, 221, 166, 185]], 3099: ['Fabricación de otros tipos de equipo de transporte n.c.p.', [93, 101, 34, 156]], 3110: ['Fabricación de muebles', [32, 171, 217, 54]], 3120: ['Fabricación de colchones y somieres', [163, 199, 77, 188]], 3210: ['Fabricación de joyas, bisutería y artículos conexos', [141, 230, 9, 123]], 3220: ['Fabricación de instrumentos musicales', [203, 7, 129, 194]], 3230: ['Fabricación de artículos y equipo para la práctica del deporte', [231, 172, 89, 22]], 3240: ['Fabricación de juegos, juguetes y rompecabezas', [38, 45, 222, 132]], 3250: ['Fabricación de instrumentos, aparatos y materiales médicos y odontológicos (incluido mobiliario)', [41, 122, 140, 230]], 3290: ['Otras industrias manufactureras n.c.p.', [25, 106, 126, 73]], 3310: ['Mantenimiento y reparación especializado de productos elaborados en metal y de maquinaria y equipo', [160, 54, 211, 77]], 3311: ['Mantenimiento y reparación especializado de productos elaborados en metal', [85, 115, 167, 111]], 3312: ['Mantenimiento y reparación especializado de maquinaria y equipo', [45, 47, 101, 245]], 3313: ['Mantenimiento y reparación especializado de equipo electrónico y óptico', [200, 23, 206, 46]], 3314: ['Mantenimiento y reparación especializado de equipo eléctrico', [128, 58, 13, 205]], 3315: ['Mantenimiento y reparación especializado de equipo de transporte, excepto los vehículos automotores, motocicletas y bicicletas', [108, 133, 188, 226]], 3319: ['Mantenimiento y reparación de otros tipos de equipos y sus componentes n.c.p.', [179, 77, 217, 247]], 3320: ['Instalación especializada de maquinaria y equipo industrial', [46, 62, 131, 244]], 3510: ['Generación, transmisión, distribución y comercialización de energía eléctrica', [68, 182, 41, 17]], 3511: ['Generación de energía eléctrica', [125, 237, 121, 201]], 3512: ['Transmisión de energía eléctrica', [143, 182, 201, 223]], 3513: ['Distribución de energía eléctrica', [60, 72, 168, 226]], 3514: ['Comercialización de energía eléctrica', [222, 177, 71, 17]], 3520: ['Producción de gas; distribución de combustibles gaseosos por tuberías', [42, 21, 195, 223]], 3530: ['Suministro de vapor y aire acondicionado', [56, 59, 75, 145]], 3600: ['Captación, tratamiento y distribución de agua', [237, 74, 133, 206]], 3700: ['Evacuación y tratamiento de aguas residuales', [83, 85, 154, 209]], 3810: ['Recolección de desechos', [6, 92, 62, 129]], 3811: ['Recolección de desechos no peligrosos', [76, 7, 34, 66]], 3812: ['Recolección de desechos peligrosos', [99, 199, 195, 10]], 3820: ['Tratamiento y disposición de desechos', [1, 8, 97, 100]], 3821: ['Tratamiento y disposición de desechos no peligrosos', [188, 192, 25, 163]], 3822: ['Tratamiento y disposición de desechos peligrosos', [32, 199, 21, 11]], 3830: ['Recuperación de materiales', [132, 6, 92, 41]], 3900: ['Actividades de saneamiento ambiental y otros servicios de gestión de desechos', [252, 185, 93, 235]] }
            , construccion: { '4110': ['Construcción de edificios', [149, 131, 118, 225]], 4111: ['Construcción de edificios residenciales', [247, 138, 29, 225]], 4112: ['Construcción de edificios no residenciales', [245, 243, 87, 244]], 4210: ['Construcción de carreteras y vías de ferrocarril', [50, 144, 155, 175]], 4220: ['Construcción de proyectos de servicio público', [250, 211, 28, 27]], 4290: ['Construcción de otras obras de ingeniería civil', [117, 243, 121, 112]], 4310: ['Demolición y preparación del terreno', [124, 143, 48, 159]], 4311: ['Demolición', [45, 195, 254, 197]], 4312: ['Preparación del terreno', [6, 1, 227, 255]], 4320: ['Instalaciones eléctricas, de fontanería y otras instalaciones especializadas', [241, 67, 241, 205]], 4321: ['Instalaciones eléctricas', [17, 54, 199, 153]], 4322: ['Instalaciones de fontanería, calefacción y aire acondicionado', [175, 243, 156, 5]], 4329: ['Otras instalaciones especializadas', [58, 85, 215, 220]], 4330: ['Terminación y acabado de edificios y obras de ingeniería civil', [95, 186, 254, 147]], 4390: ['Otras actividades especializadas para la construcción de edificios y obras de ingeniería civil', [93, 185, 81, 2]] }
            , distribucion: { '4510': ['Comercio de vehículos automotores', [225, 131, 86, 225]], 4511: ['Comercio de vehículos automotores nuevos', [14, 42, 19, 225]], 4512: ['Comercio de vehículos automotores usados', [205, 148, 49, 208]], 4610: ['Comercio al por mayor a cambio de una retribución o por contrata', [240, 237, 176, 128]], 4620: ['Comercio al por mayor de materias primas agropecuarias; animales vivos', [13, 80, 218, 44]], 4630: ['Comercio al por mayor de alimentos, bebidas y tabaco', [249, 49, 223, 175]], 4631: ['Comercio al por mayor de productos alimenticios', [87, 180, 29, 83]], 4632: ['Comercio al por mayor de bebidas y tabaco', [225, 10, 206, 167]], 4640: ['Comercio al por mayor de artículos y enseres domésticos (incluidas prendas de vestir)', [174, 251, 223, 95]], 4641: ['Comercio al por mayor de productos textiles, productos confeccionados para uso doméstico', [117, 238, 240, 211]], 4642: ['Comercio al por mayor de prendas de vestir', [63, 221, 79, 86]], 4643: ['Comercio al por mayor de calzado', [142, 184, 30, 36]], 4644: ['Comercio al por mayor de aparatos y equipo de uso doméstico', [159, 225, 60, 193]], 4645: ['Comercio al por mayor de productos farmacéuticos, medicinales, cosméticos y de tocador', [183, 94, 228, 191]], 4649: ['Comercio al por mayor de otros utensilios domésticos n.c.p.', [51, 77, 151, 115]], 4650: ['Comercio al por mayor de maquinaria y equipo', [217, 106, 116, 106]], 4651: ['Comercio al por mayor de computadores, equipo periférico y programas de informática', [221, 196, 100, 193]], 4652: ['Comercio al por mayor de equipo, partes y piezas electrónicos y de telecomunicaciones', [237, 57, 191, 184]], 4653: ['Comercio al por mayor de maquinaria y equipo agropecuarios', [50, 245, 246, 235]], 4659: ['Comercio al por mayor de otros tipos de maquinaria y equipo n.c.p.', [99, 127, 15, 77]], 4660: ['Comercio al por mayor especializado de otros productos', [150, 150, 242, 72]], 4661: ['Comercio al por mayor de combustibles sólidos, líquidos, gaseosos y productos conexos', [253, 139, 201, 21]], 4662: ['Comercio al por mayor de metales y productos metalíferos', [106, 52, 72, 83]], 4663: ['Comercio al por mayor de materiales de construcción, artículos de ferretería, pinturas, productos de vidrio, equipo y materiales de fontanería y calefacción', [118, 162, 160, 118]], 4664: ['Comercio al por mayor de productos químicos básicos, cauchos y plásticos en formas primarias y productos químicos de uso agropecuario', [187, 163, 77, 201]], 4665: ['Comercio al por mayor de desperdicios, desechos y chatarra', [162, 225, 165, 170]], 4669: ['Comercio al por mayor de otros productos n.c.p.', [242, 52, 42, 27]], 4690: ['Comercio al por mayor no especializado', [125, 36, 243, 193]] }
            , tiendas: { '4710': ['Comercio al por menor en establecimientos no especializados', [36, 51, 128, 145]], 4711: ['Comercio al por menor en establecimientos no especializados con surtido compuesto principalmente por alimentos, bebidas (alcohólicas y no alcohólicas) o tabaco', [147, 86, 155, 225]], 4719: ['Comercio al por menor en establecimientos no especializados, con surtido compuesto principalmente por productos diferentes de alimentos (víveres en general), bebidas (alcohólicas y no alcohólicas) y tabaco', [195, 111, 81, 66]], 4720: ['Comercio al por menor de alimentos (víveres en general), bebidas y tabaco, en establecimientos especializados', [225, 180, 27, 217]], 4721: ['Comercio al por menor de productos agrícolas para el consumo en establecimientos especializados', [121, 82, 14, 232]], 4722: ['Comercio al por menor de leche, productos lácteos y huevos, en establecimientos especializados', [170, 17, 158, 148]], 4723: ['Comercio al por menor de carnes (incluye aves de corral), productos cárnicos, pescados y productos de mar, en establecimientos especializados', [32, 162, 44, 53]], 4724: ['Comercio al por menor de bebidas y productos del tabaco, en establecimientos especializados', [68, 29, 129, 20]], 4729: ['Comercio al por menor de otros productos alimenticios n.c.p., en establecimientos especializados', [134, 128, 186, 241]], 4730: ['Comercio al por menor de combustible, lubricantes, aditivos y productos de limpieza para automotores, en establecimientos especializados', [83, 121, 118, 199]], 4731: ['Comercio al por menor de combustible para automotores', [24, 114, 102, 62]], 4732: ['Comercio al por menor de lubricantes (aceites, grasas), aditivos y productos de limpieza para vehículos automotores', [153, 122, 70, 160]], 4740: ['Comercio al por menor de equipos de informática y de comunicaciones en establecimientos especializados', [201, 64, 161, 248]], 4741: ['Comercio al por menor de computadores, equipos periféricos, programas de informática y equipos de telecomunicaciones en establecimientos especializados', [224, 215, 85, 243]], 4742: ['Comercio al por menor de equipos y aparatos de sonido y de video, en establecimientos especializados', [7, 128, 86, 161]], 4750: ['Comercio al por menor de otros enseres domésticos en establecimientos especializados', [26, 159, 247, 87]], 4751: ['Comercio al por menor de productos textiles en establecimientos especializados', [92, 181, 48, 5]], 4752: ['Comercio al por menor de artículos de ferretería, pinturas y productos de vidrio en establecimientos especializados', [35, 61, 175, 231]], 4753: ['Comercio al por menor de tapices, alfombras y recubrimientos para paredes y pisos en establecimientos especializados', [203, 17, 87, 32]], 4754: ['Comercio al por menor de electrodomésticos y gasodomésticos, muebles y equipos de iluminación en establecimientos especializados', [8, 36, 242, 37]], 4755: ['Comercio al por menor de artículos y utensilios de uso doméstico en establecimientos especializados', [35, 172, 142, 60]], 4759: ['Comercio al por menor de otros artículos domésticos en establecimientos especializados', [28, 161, 241, 13]], 4760: ['Comercio al por menor de artículos culturales y de entretenimiento en establecimientos especializados', [245, 214, 150, 163]], 4761: ['Comercio al por menor de libros, periódicos, materiales y artículos de papelería y escritorio, en establecimientos especializados', [180, 35, 67, 103]], 4762: ['Comercio al por menor de artículos deportivos, en establecimientos especializados', [174, 240, 99, 61]], 4769: ['Comercio al por menor de otros artículos culturales y de entretenimiento n.c.p. en establecimientos especializados', [143, 248, 253, 71]], 4770: ['Comercio al por menor de otros productos en establecimientos especializados', [103, 169, 204, 156]], 4771: ['Comercio al por menor de prendas de vestir y sus accesorios (incluye artículos de piel) en establecimientos especializados', [76, 16, 88, 97]], 4772: ['Comercio al por menor de todo tipo de calzado y artículos de cuero y sucedáneos del cuero en establecimientos especializados', [46, 64, 45, 175]], 4773: ['Comercio al por menor de productos farmacéuticos y medicinales, cosméticos y artículos de tocador en establecimientos especializados', [174, 178, 129, 106]], 4774: ['Comercio al por menor de otros productos nuevos en establecimientos especializados', [221, 58, 150, 173]], 4775: ['Comercio al por menor de artículos de segunda mano', [178, 17, 210, 72]], 4780: ['Comercio al por menor en puestos de venta móviles', [136, 57, 2, 206]], 4781: ['Comercio al por menor de alimentos, bebidas y tabaco, en puestos de venta móviles', [159, 222, 249, 91]], 4782: ['Comercio al por menor de productos textiles, prendas de vestir y calzado, en puestos de venta móviles', [210, 45, 161, 82]], 4789: ['Comercio al por menor de otros productos en puestos de venta móviles', [212, 68, 222, 83]], 4790: ['Comercio al por menor no realizado en establecimientos, puestos de venta o mercados', [61, 117, 42, 236]], 4791: ['Comercio al por menor realizado a través de internet', [238, 192, 168, 250]], 4792: ['Comercio al por menor realizado a través de casas de venta o por correo', [75, 45, 78, 112]], 4799: ['Otros tipos de comercio al por menor no realizado en establecimientos, puestos de venta o mercados', [113, 98, 35, 126]] }
            , transporte: { 4910: ['Transporte férreo', [191, 39, 126, 205]], 4911: ['Transporte férreo de pasajeros', [59, 155, 143, 67]], 4912: ['Transporte férreo de carga', [129, 216, 115, 54]], 4920: ['Transporte terrestre público automotor', [181, 175, 96, 225]], 4921: ['Transporte de pasajeros', [123, 99, 63, 225]], 4922: ['Transporte mixto', [181, 233, 140, 240]], 4923: ['Transporte de carga por carretera', [186, 4, 220, 55]], 4930: ['Transporte por tuberías', [17, 75, 220, 70]], 5010: ['Transporte marítimo y de cabotaje', [7, 98, 89, 221]], 5011: ['Transporte de pasajeros marítimo y de cabotaje', [157, 18, 62, 89]], 5012: ['Transporte de carga marítimo y de cabotaje', [111, 203, 224, 137]], 5020: ['Transporte fluvial', [26, 200, 104, 90]], 5021: ['Transporte fluvial de pasajeros', [68, 161, 107, 14]], 5022: ['Transporte fluvial de carga', [193, 128, 127, 122]], 5110: ['Transporte aéreo de pasajeros', [215, 60, 164, 155]], 5111: ['Transporte aéreo nacional de pasajeros', [61, 16, 252, 202]], 5112: ['Transporte aéreo internacional de pasajeros', [136, 215, 55, 37]], 5120: ['Transporte aéreo de carga', [30, 21, 40, 75]], 5121: ['Transporte aéreo nacional de carga', [240, 101, 170, 159]], 5122: ['Transporte aéreo internacional de carga', [147, 108, 223, 167]], 5220: ['Actividades de las estaciones, vías y servicios complementarios para el transporte', [179, 47, 11, 4]], 5221: ['Actividades de estaciones, vías y servicios complementarios para el transporte terrestre', [109, 154, 132, 102]], 5222: ['Actividades de puertos y servicios complementarios para el transporte acuático', [117, 41, 72, 206]], 5223: ['Actividades de aeropuertos, servicios de navegación aérea y demás actividades conexas al transporte aéreo', [139, 156, 95, 22]], 5224: ['Manipulación de carga', [129, 202, 148, 244]], 5229: ['Otras actividades complementarias al transporte', [15, 132, 201, 49]], 5310: ['Actividades postales nacionales', [63, 101, 28, 211]], 5320: ['Actividades de mensajería', [81, 213, 5, 70]] }
            , hoteleria: { '5510': ['Actividades de alojamiento de estancias cortas', [214, 145, 2, 162]], 5511: ['Alojamiento en hoteles', [245, 243, 109, 23]], 5512: ['Alojamiento en apartahoteles', [47, 196, 238, 48]], 5513: ['Alojamiento en centros vacacionales', [142, 112, 209, 225]], 5514: ['Alojamiento rural', [179, 240, 227, 193]], 5519: ['Otros tipos de alojamiento para visitantes', [161, 212, 205, 91]], 5520: ['Actividades de zonas de camping y parques para vehículos recreacionales', [27, 242, 25, 125]], 5530: ['Servicio de estancia por horas', [219, 29, 250, 158]], 5590: ['Otros tipos de alojamiento n.c.p.', [99, 174, 163, 255]] }
            , comunicaciones: { 'Actividades de edición': [109, 206, 92, 223], 'Edición de libros, publicaciones periódicas y otras actividades de edición': [67, 36, 218, 199], 'Edición de libros': [114, 243, 180, 194], 'Edición de directorios y listas de correo': [90, 253, 212, 225], 'Edición de periódicos, revistas y otras publicaciones periódicas': [19, 0, 231, 201], 'Otros trabajos de edición': [51, 243, 233, 154], 'Edición de programas de informática (software)': [157, 104, 237, 234], 'Actividades cinematográficas, de video y producción de programas de televisión, grabación de sonido y edición de música': [225, 3, 31, 113], 'Actividades de producción de películas cinematográficas, video y producción de programas, anuncios y comerciales de televisión': [248, 28, 244, 192], 'Actividades de producción de películas cinematográficas, videos, programas, anuncios y comerciales de televisión': [6, 235, 215, 144], 'Actividades de postproducción de películas cinematográficas, videos, programas, anuncios y comerciales de televisión': [53, 55, 144, 254], 'Actividades de distribución de películas cinematográficas, videos, programas, anuncios y comerciales de televisión': [32, 226, 88, 143], 'Actividades de exhibición de películas cinematográficas y videos': [247, 3, 57, 243], 'Actividades de grabación de sonido y edición de música': [158, 168, 170, 151], 'Actividades de programación, transmisión y/o difusión': [100, 222, 97, 158], 'Actividades de programación y transmisión en el servicio de radiodifusión sonora': [113, 199, 243, 252], 'Actividades de programación y transmisión de televisión': [129, 254, 138, 221], 'Telecomunicaciones': [233, 153, 6, 242], 'Actividades de telecomunicaciones alámbricas': [54, 111, 93, 225], 'Actividades de telecomunicaciones inalámbricas': [119, 246, 54, 142], 'Actividades de telecomunicación satelital': [70, 131, 66, 247], 'Otras actividades de telecomunicaciones': [17, 251, 59, 141], 'Desarrollo de sistemas informáticos (planificación, análisis, diseño, programación, pruebas), consultoría informática y actividades relacionadas': [139, 153, 237, 159], 'Actividades de desarrollo de sistemas informáticos (planificación, análisis, diseño, programación, pruebas)': [182, 166, 47, 122], 'Actividades de consultoría informática y actividades de administración de instalaciones informáticas': [171, 144, 146, 194], 'Otras actividades de tecnologías de información y actividades de servicios informáticos': [195, 236, 189, 211], 'Actividades de servicios de información': [181, 71, 48, 230], 'Procesamiento de datos, alojamiento (hosting) y actividades relacionadas; portales web': [217, 15, 20, 163], 'Procesamiento de datos, alojamiento (hosting) y actividades relacionadas': [219, 2, 200, 116], 'Portales web': [206, 28, 172, 154], 'Otras actividades de servicios de información': [147, 116, 151, 249], 'Actividades de agencias de noticias': [223, 119, 50, 137], 'Otras actividades de servicios de información n.c.p.': [19, 172, 174, 160] }
            , financieras: { '8420': ['Prestación de servicios a la comunidad en general', [168, 212, 248, 51]], 8421: ['Relaciones exteriores', [218, 137, 171, 34]], 8422: ['Actividades de defensa', [208, 132, 25, 94]], 8423: ['Orden público y actividades de seguridad', [13, 161, 94, 242]], 8424: ['Administración de justicia', [205, 143, 11, 187]], 8430: ['Actividades de planes de seguridad social de afiliación obligatoria', [164, 23, 211, 127]], 6399: ['Otras actividades de servicios de información n.c.p.', [67, 135, 78, 104]], 6410: ['Intermediación monetaria', [117, 47, 90, 158]], 6411: ['Banco Central', [197, 136, 11, 101]], 6412: ['Bancos comerciales', [11, 205, 56, 58]], 6420: ['Otros tipos de intermediación monetaria', [60, 119, 74, 32]], 6421: ['Actividades de las corporaciones financieras', [79, 91, 218, 189]], 6422: ['Actividades de las compañías de financiamiento', [102, 241, 241, 75]], 6423: ['Banca de segundo piso', [46, 197, 229, 88]], 6424: ['Actividades de las cooperativas financieras', [164, 163, 216, 86]], 6430: ['Fideicomisos, fondos (incluye fondos de cesantías) y entidades financieras similares', [232, 4, 245, 172]], 6431: ['Fideicomisos, fondos y entidades financieras similares', [246, 52, 103, 241]], 6432: ['Fondos de cesantías', [254, 115, 164, 229]], 6490: ['Otras actividades de servicio financiero, excepto las de seguros y pensiones', [67, 241, 175, 173]], 6491: ['Leasing financiero (arrendamiento financiero)', [185, 142, 155, 114]], 6492: ['Actividades financieras de fondos de empleados y otras formas asociativas del sector solidario', [188, 19, 90, 178]], 6493: ['Actividades de compra de cartera o factoring', [103, 165, 134, 235]], 6494: ['Otras actividades de distribución de fondos', [98, 237, 86, 8]], 6495: ['Instituciones especiales oficiales', [221, 127, 76, 43]], 6496: ['Capitalización', [75, 243, 221, 42]], 6499: ['Otras actividades de servicio financiero, excepto las de seguros y pensiones n.c.p.', [116, 84, 157, 83]], 6510: ['Seguros', [233, 81, 194, 29]], 6511: ['Seguros generales', [177, 73, 182, 170]], 6512: ['Seguros de vida', [162, 210, 238, 97]], 6513: ['Reaseguros', [229, 52, 29, 76]], 6515: ['Seguros de salud', [21, 63, 96, 243]], 6520: ['Servicios de seguros sociales excepto los de pensiones', [164, 184, 97, 200]], 6521: ['Servicios de seguros sociales de salud', [54, 191, 45, 85]], 6522: ['Servicios de seguros sociales en riesgos laborales', [77, 224, 199, 128]], 6523: ['Servicios de seguros sociales en riesgos familia', [65, 225, 220, 47]], 6530: ['Servicios de seguros sociales en pensiones, excepto los programas de seguridad social', [178, 13, 8, 35]], 6531: ['Régimen de prima media con prestación definida (RPM)', [56, 221, 97, 132]], 6532: ['Régimen de ahorro individual con solidaridad (RAIS)', [249, 237, 192, 15]], 6610: ['Actividades auxiliares de las actividades de servicios financieros, excepto las de seguros y pensiones', [140, 238, 240, 118]], 6611: ['Administración de mercados financieros', [220, 74, 231, 7]], 6612: ['Corretaje de valores y de contratos de productos básicos', [139, 3, 143, 11]], 6613: ['Otras actividades relacionadas con el mercado de valores', [4, 7, 214, 27]], 6614: ['Actividades de las sociedades de intermediación cambiaria y de servicios financieros especiales', [165, 123, 131, 230]], 6615: ['Actividades de los profesionales de compra y venta de divisas', [33, 168, 76, 99]], 6619: ['Otras actividades auxiliares de las actividades de servicios financieros n.c.p.', [16, 182, 86, 211]] }
            , servicioTecnico: { '6620': ['Actividades de servicios auxiliares de los servicios de seguros y pensiones', [81, 144, 208, 87]], 6621: ['Actividades de agentes y corredores de seguros', [175, 248, 204, 100]], 6629: ['Evaluación de riesgos y daños, y otras actividades de servicios auxiliares', [232, 71, 205, 71]], 6630: ['Actividades de administración de fondos', [57, 53, 29, 216]], 6810: ['Actividades inmobiliarias realizadas con bienes propios o arrendados', [52, 199, 84, 145]], 6820: ['Actividades inmobiliarias realizadas a cambio de una retribución o por contrata', [75, 28, 12, 198]], 6910: ['Actividades jurídicas', [132, 196, 206, 203]], 6920: ['Actividades de contabilidad, teneduría de libros, auditoría financiera y asesoría tributaria', [120, 98, 116, 250]], 7010: ['Actividades de administración empresarial', [23, 50, 4, 55]], 7020: ['Actividades de consultoría de gestión', [180, 214, 134, 98]], 7110: ['Actividades de arquitectura e ingeniería y otras actividades conexas de consultoría técnica', [118, 130, 51, 80]], 7111: ['Actividades de arquitectura', [178, 51, 100, 157]], 7112: ['Actividades de ingeniería y otras actividades conexas de consultoría técnica', [170, 197, 245, 133]], 7120: ['Ensayos y análisis técnicos', [107, 176, 70, 72]], 7210: ['Investigaciones y desarrollo experimental en el campo de las ciencias naturales y la ingeniería', [89, 144, 57, 112]] }
            , talleres: { 4520: ['Mantenimiento y reparación de vehículos automotores', [250, 174, 86, 236]], 4530: ['Comercio de partes, piezas (autopartes) y accesorios (lujos) para vehículos automotores', [231, 192, 50, 45]], 4540: ['Comercio, mantenimiento y reparación de motocicletas y de sus partes, piezas y accesorios', [217, 80, 51, 30]], 4541: ['Comercio de motocicletas y de sus partes, piezas y accesorios', [154, 137, 132, 142]], 4542: ['Mantenimiento y reparación de motocicletas y de sus partes y piezas', [108, 44, 110, 148]] }
            , estatales: { '8410': ['Administración del Estado y aplicación de la política económica y social de la comunidad', [195, 43, 126, 111]], 8411: ['Actividades legislativas de la administración pública', [171, 31, 230, 17]], 8412: ['Actividades ejecutivas de la administración pública', [156, 26, 163, 67]], 8413: ['Regulación de las actividades de organismos que prestan servicios de salud, educativos, culturales y otros servicios sociales, excepto servicios de seguridad social', [89, 187, 141, 241]], 8414: ['Actividades reguladoras y facilitadoras de la actividad económica', [136, 209, 196, 70]], 8415: ['Actividades de los órganos de control y otras instituciones', [87, 3, 13, 205]] }
            , comidas: { '5610': ['Actividades de restaurantes, cafeterías y servicio móvil de comidas', [33, 82, 36, 152]], 5611: ['Expendio a la mesa de comidas preparadas', [143, 89, 61, 223]], 5612: ['Expendio por autoservicio de comidas preparadas', [60, 171, 2, 8]], 5613: ['Expendio de comidas preparadas en cafeterías', [193, 127, 237, 158]], 5619: ['Otros tipos de expendio de comidas preparadas n.c.p.', [84, 242, 73, 106]], 5620: ['Actividades de catering para eventos y otros servicios de comidas', [229, 8, 57, 41]], 5621: ['Catering para eventos', [153, 75, 9, 235]], 5629: ['Actividades de otros servicios de comidas', [24, 31, 172, 167]] }
            , educacion: { '7220': ['Investigaciones y desarrollo experimental en el campo de las ciencias sociales y las humanidades', [127, 233, 201, 97]], 7310: ['Publicidad', [41, 78, 142, 52]], 7320: ['Estudios de mercado y realización de encuestas de opinión pública', [88, 105, 10, 228]], 7410: ['Actividades especializadas de diseño', [249, 124, 139, 14]], 7420: ['Actividades de fotografía', [102, 158, 223, 138]], 7490: ['Otras actividades profesionales, científicas y técnicas n.c.p.', [204, 216, 189, 8]], 8510: ['Educación de la primera infancia, preescolar y básica primaria', [115, 38, 109, 165]], 8511: ['Educación de la primera infancia', [41, 38, 249, 41]], 8512: ['Educación preescolar', [106, 158, 66, 199]], 8513: ['Educación básica primaria', [130, 223, 67, 178]], 8520: ['Educación secundaria y de formación laboral', [82, 160, 4, 81]], 8521: ['Educación básica secundaria', [116, 6, 204, 112]], 8522: ['Educación media académica', [228, 184, 139, 31]], 8523: ['Educación media técnica', [137, 3, 152, 95]], 8530: ['Establecimientos que combinan diferentes niveles de educación', [169, 160, 218, 71]], 8540: ['Educación superior', [213, 152, 58, 253]], 8541: ['Educación técnica profesional', [86, 77, 154, 183]], 8542: ['Educación tecnológica', [140, 53, 145, 151]], 8543: ['Educación de instituciones universitarias o de escuelas tecnológicas', [129, 2, 205, 67]], 8544: ['Educación de universidades', [178, 215, 12, 1]] }
            , salud: { '8550': ['Otros tipos de educación', [19, 38, 85, 155]], 8551: ['Formación para el trabajo', [183, 65, 24, 73]], 8552: ['Enseñanza deportiva y recreativa', [192, 243, 214, 26]], 8553: ['Enseñanza cultural', [32, 201, 29, 9]], 8559: ['Otros tipos de educación n.c.p.', [19, 208, 241, 21]], 8560: ['Actividades de apoyo a la educación', [150, 229, 224, 27]], 8610: ['Actividades de hospitales y clínicas, con internación', [157, 140, 53, 237]], 8620: ['Actividades de práctica médica y odontológica, sin internación', [66, 70, 161, 237]], 8621: ['Actividades de la práctica médica, sin internación', [146, 234, 43, 200]], 8622: ['Actividades de la práctica odontológica', [84, 139, 123, 167]], 8690: ['Otras actividades de atención relacionadas con la salud humana', [11, 69, 97, 206]], 8691: ['Actividades de apoyo diagnóstico', [154, 228, 236, 208]], 8692: ['Actividades de apoyo terapéutico', [94, 151, 7, 81]], 8699: ['Otras actividades de atención de la salud humana', [218, 102, 180, 168]], 8710: ['Actividades de atención residencial medicalizada de tipo general', [240, 204, 255, 4]], 8720: ['Actividades de atención residencial, para el cuidado de pacientes con retardo mental, enfermedad mental y consumo de sustancias psicoactivas', [125, 12, 247, 157]] }
            , culturales: { '8730': ['Actividades de atención en instituciones para el cuidado de personas mayores y/o discapacitadas', [36, 239, 217, 22]], 8790: ['Otras actividades de atención en instituciones con alojamiento', [192, 187, 213, 84]], 8810: ['Actividades de asistencia social sin alojamiento para personas mayores y discapacitadas', [71, 156, 64, 108]], 8890: ['Otras actividades de asistencia social sin alojamiento', [82, 194, 167, 134]], 8891: ['Actividades de guarderías para niños y niñas', [108, 56, 62, 72]], 8899: ['Otras actividades de asistencia social sin alojamiento n.c.p.', [183, 165, 88, 128]], 9000: ['Actividades creativas, artísticas y de entretenimiento', [159, 225, 57, 148]], 9001: ['Creación literaria', [133, 13, 245, 222]], 9002: ['Creación musical', [150, 16, 223, 29]], 9003: ['Creación teatral', [175, 155, 140, 9]], 9004: ['Creación audiovisual', [135, 223, 237, 148]], 9005: ['Artes plásticas y visuales', [113, 99, 131, 236]], 9006: ['Actividades teatrales', [112, 120, 17, 178]], 9007: ['Actividades de espectáculos musicales en vivo', [94, 224, 58, 137]], 9008: ['Otras actividades de espectáculos en vivo n.c.p.', [244, 229, 198, 57]], 9100: ['Actividades de bibliotecas, archivos, museos y otras actividades culturales', [9, 118, 204, 199]], 9101: ['Actividades de bibliotecas y archivos', [73, 232, 46, 101]], 9102: ['Actividades y funcionamiento de museos, conservación de edificios y sitios históricos', [44, 254, 49, 74]], 9103: ['Actividades de jardines botánicos, zoológicos y reservas naturales', [80, 142, 127, 57]], 9200: ['Actividades de juegos de azar y apuestas', [75, 138, 185, 251]], 9310: ['Actividades deportivas', [64, 6, 216, 59]] }
            , serviciosGenerales: { '9311': ['Gestión de instalaciones deportivas', [61, 134, 33, 108]], '9312': ['Actividades de clubes deportivos', [29, 25, 250, 28]], 9319: ['Otras actividades deportivas', [53, 9, 239, 221]], 9320: ['Otras actividades recreativas y de esparcimiento', [133, 188, 122, 89]], 9321: ['Actividades de parques de atracciones y parques temáticos', [65, 21, 230, 82]], 9329: ['Otras actividades recreativas y de esparcimiento n.c.p.', [64, 169, 148, 76]], 9410: ['Actividades de asociaciones empresariales y de empleadores, y asociaciones profesionales', [208, 201, 203, 52]], 9411: ['Actividades de asociaciones empresariales y de empleadores', [231, 152, 202, 142]], 9412: ['Actividades de asociaciones profesionales', [147, 99, 32, 208]], 9420: ['Actividades de sindicatos de empleados', [214, 131, 23, 210]], 9490: ['Actividades de otras asociaciones', [125, 220, 149, 2]], 9491: ['Actividades de asociaciones religiosas', [228, 29, 109, 38]], 9492: ['Actividades de asociaciones políticas', [143, 95, 110, 176]], 9499: ['Actividades de otras asociaciones n.c.p.', [135, 91, 58, 25]], 9523: ['Reparación de calzado y artículos de cuero', [197, 141, 131, 51]], 9524: ['Reparación de muebles y accesorios para el hogar', [221, 239, 155, 16]], 9529: ['Mantenimiento y reparación de otros efectos personales y enseres domésticos', [109, 171, 144, 250]], 9600: ['Otras actividades de servicios personales', [33, 99, 34, 240]], 9601: ['Lavado y limpieza, incluso la limpieza en seco, de productos textiles y de piel', [250, 202, 210, 235]], 9602: ['Peluquería y otros tratamientos de belleza', [255, 77, 21, 24]], 9603: ['Pompas fúnebres y actividades relacionadas', [246, 174, 235, 121]], 9609: ['Otras actividades de servicios personales n.c.p.', [131, 77, 135, 160]], 9700: ['Actividades de los hogares individuales como empleadores de personal doméstico', [250, 221, 100, 253]], 9810: ['Actividades no diferenciadas de los hogares individuales como productores de bienes para uso propio', [147, 65, 166, 33]], 9820: ['Actividades no diferenciadas de los hogares individuales como productores de servicios para uso propio', [250, 92, 30, 48]], 9900: ['Actividades de organizaciones y entidades extraterritoriales', [131, 162, 119, 56]], 5210: ['Almacenamiento y depósito', [42, 63, 95, 12]], 5630: ['Expendio de bebidas alcohólicas para el consumo dentro del establecimiento', [207, 82, 116, 187]], 5810: ['Edición de libros, publicaciones periódicas y otras actividades de edición', [176, 169, 151, 137]], 5811: ['Edición de libros', [137, 99, 242, 9]], 5812: ['Edición de directorios y listas de correo', [88, 152, 44, 17]], 5813: ['Edición de periódicos, revistas y otras publicaciones periódicas', [5, 118, 107, 130]], 5819: ['Otros trabajos de edición', [103, 170, 5, 81]], 5820: ['Edición de programas de informática (software)', [239, 62, 127, 113]], 5910: ['Actividades de producción de películas cinematográficas, video y producción de programas, anuncios y comerciales de televisión', [168, 87, 118, 51]], 5911: ['Actividades de producción de películas cinematográficas, videos, programas, anuncios y comerciales de televisión', [166, 112, 207, 67]], 5912: ['Actividades de postproducción de películas cinematográficas, videos, programas, anuncios y comerciales de televisión', [155, 121, 237, 176]], 5913: ['Actividades de distribución de películas cinematográficas, videos, programas, anuncios y comerciales de televisión', [83, 92, 9, 163]], 5914: ['Actividades de exhibición de películas cinematográficas y videos', [172, 43, 69, 55]], 5920: ['Actividades de grabación de sonido y edición de música', [19, 48, 101, 153]], 6010: ['Actividades de programación y transmisión en el servicio de radiodifusión sonora', [138, 54, 3, 235]], 6020: ['Actividades de programación y transmisión de televisión', [168, 222, 87, 230]], 6110: ['Actividades de telecomunicaciones alámbricas', [188, 220, 40, 142]], 6120: ['Actividades de telecomunicaciones inalámbricas', [94, 191, 195, 39]], 6130: ['Actividades de telecomunicación satelital', [133, 126, 124, 163]], 6190: ['Otras actividades de telecomunicaciones', [212, 116, 29, 100]], 6200: ['Desarrollo de sistemas informáticos (planificación, análisis, diseño, programación, pruebas), consultoría informática y actividades relacionadas', [27, 8, 17, 17]], 6201: ['Actividades de desarrollo de sistemas informáticos (planificación, análisis, diseño, programación, pruebas)', [231, 189, 3, 15]], 6202: ['Actividades de consultoría informática y actividades de administración de instalaciones informáticas', [13, 107, 108, 32]], 6209: ['Otras actividades de tecnologías de información y actividades de servicios informáticos', [58, 22, 126, 224]], 6310: ['Procesamiento de datos, alojamiento (hosting) y actividades relacionadas; portales web', [160, 197, 63, 60]], 6311: ['Procesamiento de datos, alojamiento (hosting) y actividades relacionadas', [104, 171, 23, 240]], 6312: ['Portales web', [176, 212, 4, 102]], 6390: ['Otras actividades de servicios de información', [123, 71, 179, 57]], 6391: ['Actividades de agencias de noticias', [86, 64, 98, 73]], 7500: ['Actividades veterinarias', [2, 170, 60, 28]], 7710: ['Alquiler y arrendamiento de vehículos automotores', [84, 129, 255, 85]], 7720: ['Alquiler y arrendamiento de efectos personales y enseres domésticos', [205, 155, 244, 165]], 7721: ['Alquiler y arrendamiento de equipo recreativo y deportivo', [139, 249, 84, 159]], 7722: ['Alquiler de videos y discos', [61, 59, 26, 215]], 7729: ['Alquiler y arrendamiento de otros efectos personales y enseres domésticos n.c.p.', [71, 11, 170, 15]], 7730: ['Alquiler y arrendamiento de otros tipos de maquinaria, equipo y bienes tangibles n.c.p.', [110, 24, 125, 132]], 7740: ['Arrendamiento de propiedad intelectual y productos similares, excepto obras protegidas por derechos de autor', [25, 126, 192, 117]], 7810: ['Actividades de agencias de gestión y colocación de empleo', [215, 168, 64, 149]], 7820: ['Actividades de empresas de servicios temporales', [126, 57, 194, 219]], 7830: ['Otras actividades de provisión de talento humano', [163, 40, 221, 59]], 7910: ['Actividades de las agencias de viajes y operadores turísticos', [207, 71, 22, 59]], 7911: ['Actividades de las agencias de viaje', [179, 31, 10, 151]], 7912: ['Actividades de operadores turísticos', [147, 25, 245, 122]], 7990: ['Otros servicios de reserva y actividades relacionadas', [101, 74, 53, 193]], 8010: ['Actividades de seguridad privada', [216, 22, 141, 75]], 8020: ['Actividades de servicios de sistemas de seguridad', [66, 17, 56, 185]], 8030: ['Actividades de detectives e investigadores privados', [176, 137, 12, 121]], 8110: ['Actividades combinadas de apoyo a instalaciones', [66, 7, 129, 51]], 8120: ['Actividades de limpieza', [33, 80, 204, 121]], 8121: ['Limpieza general interior de edificios', [181, 76, 44, 120]], 8129: ['Otras actividades de limpieza de edificios e instalaciones industriales', [103, 101, 234, 216]], 8130: ['Actividades de paisajismo y servicios de mantenimiento conexos', [124, 13, 41, 160]], 8210: ['Actividades administrativas y de apoyo de oficina', [236, 177, 50, 10]], 8211: ['Actividades combinadas de servicios administrativos de oficina', [227, 246, 78, 216]], 8219: ['Fotocopiado, preparación de documentos y otras actividades especializadas de apoyo a oficina', [192, 30, 32, 13]], 8220: ['Actividades de centros de llamadas (call center)', [138, 115, 78, 101]], 8230: ['Organización de convenciones y eventos comerciales', [94, 214, 186, 47]], 8290: ['Actividades de servicios de apoyo a las empresas n.c.p.', [242, 69, 9, 44]], 8291: ['Actividades de agencias de cobranza y oficinas de calificación crediticia', [179, 106, 140, 204]], 8292: ['Actividades de envase y empaque', [224, 250, 77, 190]], 9510: ['Mantenimiento y reparación de computadores y equipo de comunicaciones', [111, 131, 221, 156]], 9511: ['Mantenimiento y reparación de computadores y de equipo periférico', [43, 9, 183, 244]], 9512: ['Mantenimiento y reparación de equipos de comunicación', [136, 211, 208, 57]], 9520: ['Mantenimiento y reparación de efectos personales y enseres domésticos', [30, 244, 132, 235]], 9521: ['Mantenimiento y reparación de aparatos electrónicos de consumo', [241, 59, 175, 151]], 9522: ['Mantenimiento y reparación de aparatos y equipos domésticos y de jardinería', [29, 159, 7, 175]], 8299: ['Otras actividades de servicio de apoyo a las empresas n.c.p.', [226, 3, 149, 164]] }
            ,demandaPopUpFileds:[
                
                  {
                    fieldName: "municipio",
                    visible: true,
                    label: "Municipio",
                    
                  },{
                    fieldName: "genero ",
                    visible: true,
                    label: "Genero ",
                  },
                {
                    fieldName: "intereses",
                    visible: true,
                    label: "Intereses Demandados  ",
                  },
                  {
                      fieldName: "rangos_de_ ",
                      visible: true,
                      label: "Rangos de edad  ",
                    },
                    {
                        fieldName: "la_platafo ",
                        visible: true,
                        label: "Plataforma  ",
                      },
                      {
                          fieldName: "número_de",
                          visible: true,
                          label: "Número de interacciones",
                        },
                        {
                            fieldName: "oferta_cii",
                            visible: true,
                            label: "Código CIIU ",
                          },
                          {
                              fieldName: "oferta_c_1",
                              visible: true,
                              label: "Descripción CIIU",
                            }
        
            ],demandaReferencePopUpFileds:[
                
                {
                  fieldName: "demanda_municipio",
                  visible: true,
                  label: "Municipio",
                  
                },{
                  fieldName: "demanda_genero",
                  visible: true,
                  label: "Genero ",
                },
              {
                  fieldName: "demanda_interes",
                  visible: true,
                  label: "Intereses Demandados  ",
                },
                {
                    fieldName: "demanda_rangoedad ",
                    visible: true,
                    label: "Rangos de edad  ",
                  },
                  {
                      fieldName: "demanda_plataforma ",
                      visible: true,
                      label: "Plataforma  ",
                    },
                    {
                        fieldName: "demanda_nrousuario",
                        visible: true,
                        label: "Número de interacciones",
                      },
                      {
                          fieldName: "demanda_ciiu_1",
                          visible: true,
                          label: "Código CIIU ",
                        },
                        {
                            fieldName: "demanda_ciiu1_des",
                            visible: true,
                            label: "Descripción CIIU",
                          }
      
          ]
            , popUpFields: [
                {
                    fieldName: "Point_Count",
                    visible: false,
                    label: "Count of Points",
                    format: {
                        places: 0,
                        digitSeparator: true
                    }
                },
                {
                    fieldName: "oferta_ciiu1_des",
                    visible: true,
                    label: "Actividad económica",

                }, {
                    fieldName: "oferta_id",
                    visible: true,
                    label: "id",
                },
                {
                    fieldName: "oferta_fec_matricula",
                    visible: true,
                    label: "Fecha de  matricula  ",
                },
                {
                    fieldName: "oferta_fec_renovacion",
                    visible: true,
                    label: "Fecha de  renovacion  ",
                },
                {
                    fieldName: "oferta_ult_ano_ren",
                    visible: true,
                    label: "Último Año Renovado",
                },
                {
                    fieldName: "oferta_fec_cancelacion",
                    visible: true,
                    label: "Fecha de  cancelacion  ",
                },
                {
                    fieldName: "oferta_dir_comercial",
                    visible: true,
                    label: "Dirección comercial  ",
                },
                {
                    fieldName: "oferta_mun_c",
                    visible: true,
                    label: "Código  municpio ",
                },
                {
                    fieldName: "oferta_tel_com1",
                    visible: true,
                    label: "Telefono com1  ",
                },
                {
                    fieldName: "oferta_tel_com2",
                    visible: true,
                    label: "Telefono com2  ",
                },
                {
                    fieldName: "oferta_email_comercial",
                    visible: true,
                    label: "Email comercial  ",
                },
                {
                    fieldName: "oferta_ciiu_1",
                    visible: true,
                    label: "Código ciiu 1  ",
                },
                {
                    fieldName: "oferta_ciiu1_des",
                    visible: true,
                    label: "Código ciiu 1  Descripción ",
                },
                {
                    fieldName: "oferta_ciiu_2",
                    visible: true,
                    label: "Código ciiu 2  ",
                },
                {
                    fieldName: "oferta_ciiu2_des",
                    visible: true,
                    label: "Código ciiu 2  Descripción ",
                },
                {
                    fieldName: "oferta_ciiu_3",
                    visible: true,
                    label: "Código ciiu 3  ",
                },
                {
                    fieldName: "oferta_ciiu3_des",
                    visible: true,
                    label: "Código ciiu 3  Descripción ",
                },
                {
                    fieldName: "oferta_actividad",
                    visible: true,
                    label: "Actividad",
                },
                {
                    fieldName: "oferta_ign_tam_empresarial",
                    visible: true,
                    label: "Tamaño empresarial  2",
                },
                {
                    fieldName: "oferta_tam_empresarial",
                    visible: true,
                    label: "Tamaño empresarial  ",
                },
                {
                    fieldName: "oferta_persona",
                    visible: true,
                    label: "Persona",
                },
                {
                    fieldName: "oferta_activo_total",
                    visible: true,
                    label: "Activo total  ",
                },
                {
                    fieldName: "oferta_patrimonio",
                    visible: true,
                    label: "Patrimonio",
                },
                {
                    fieldName: "oferta_id_prop",
                    visible: true,
                    label: "Id Propietario ",
                },
                {
                    fieldName: "oferta_nom_prop",
                    visible: true,
                    label: "Nombre Propietario ",
                },
                {
                    fieldName: "oferta_nom_rep_legal",
                    visible: true,
                    label: "Nombre representante legal",
                },
                {
                    fieldName: "oferta_dir_normalizada",
                    visible: true,
                    label: "Dirección normalizada  ",
                },
                {
                    fieldName: "oferta_usuario",
                    visible: true,
                    label: "Usuario",
                },
                {
                    fieldName: "oferta_score",
                    visible: true,
                    label: "Score",
                },
                {
                    fieldName: "oferta_ciiu4_des",
                    visible: true,
                    label: "Código Ciiu 4 Descripción ",
                },
                {
                    fieldName: "oferta_ciiu_4",
                    visible: true,
                    label: "Código Ciiu 4  ",
                },
                {
                    fieldName: "oferta_organizacion",
                    visible: true,
                    label: "Organizacion",
                },
                {
                    fieldName: "oferta_nit",
                    visible: true,
                    label: "Nit",
                },
                {
                    fieldName: "oferta_identificacion",
                    visible: true,
                    label: "Identificacion",
                },
                {
                    fieldName: "oferta_clase_id",
                    visible: true,
                    label: "Identificador de la  clase ",
                },
                {
                    fieldName: "oferta_razon_social",
                    visible: true,
                    label: "Razón social  ",
                },
                {
                    fieldName: "oferta_est_matricula",
                    visible: true,
                    label: "Estado de  matricula  ",
                },
                {
                    fieldName: "oferta_categoria",
                    visible: true,
                    label: "Categoria",
                },
                {
                    fieldName: "oferta_matricula",
                    visible: true,
                    label: "Matricula",
                },

            ]
            , defaultIcon: CIMSymbol.fromJSON({
                "type": "CIMSymbolReference",
                "symbol": {
                    "type": "CIMPointSymbol",
                    "symbolLayers": [
                        {
                            "type": "CIMVectorMarker",
                            "enable": true,
                            "anchorPointUnits": "Relative",
                            "dominantSizeAxis3D": "Y",
                            "size": 5,
                            "billboardMode3D": "FaceNearPlane",
                            "frame": {
                                "xmin": 0,
                                "ymin": 0,
                                "xmax": 21,
                                "ymax": 21
                            },
                            "markerGraphics": [
                                {
                                    "type": "CIMMarkerGraphic",
                                    "geometry": {
                                        "rings": [
                                            [
                                                [
                                                    10.5,
                                                    18.8
                                                ],
                                                [
                                                    12.12,
                                                    18.64
                                                ],
                                                [
                                                    13.67,
                                                    18.17
                                                ],
                                                [
                                                    15.11,
                                                    17.4
                                                ],
                                                [
                                                    16.37,
                                                    16.37
                                                ],
                                                [
                                                    17.4,
                                                    15.11
                                                ],
                                                [
                                                    18.17,
                                                    13.67
                                                ],
                                                [
                                                    18.64,
                                                    12.12
                                                ],
                                                [
                                                    18.8,
                                                    10.5
                                                ],
                                                [
                                                    18.64,
                                                    8.88
                                                ],
                                                [
                                                    18.17,
                                                    7.33
                                                ],
                                                [
                                                    17.4,
                                                    5.89
                                                ],
                                                [
                                                    16.37,
                                                    4.63
                                                ],
                                                [
                                                    15.11,
                                                    3.6
                                                ],
                                                [
                                                    13.67,
                                                    2.83
                                                ],
                                                [
                                                    12.12,
                                                    2.36
                                                ],
                                                [
                                                    10.5,
                                                    2.2
                                                ],
                                                [
                                                    8.88,
                                                    2.36
                                                ],
                                                [
                                                    7.33,
                                                    2.83
                                                ],
                                                [
                                                    5.89,
                                                    3.6
                                                ],
                                                [
                                                    4.63,
                                                    4.63
                                                ],
                                                [
                                                    3.6,
                                                    5.89
                                                ],
                                                [
                                                    2.83,
                                                    7.33
                                                ],
                                                [
                                                    2.36,
                                                    8.88
                                                ],
                                                [
                                                    2.2,
                                                    10.5
                                                ],
                                                [
                                                    2.36,
                                                    12.12
                                                ],
                                                [
                                                    2.83,
                                                    13.67
                                                ],
                                                [
                                                    3.6,
                                                    15.11
                                                ],
                                                [
                                                    4.63,
                                                    16.37
                                                ],
                                                [
                                                    5.89,
                                                    17.4
                                                ],
                                                [
                                                    7.33,
                                                    18.17
                                                ],
                                                [
                                                    8.88,
                                                    18.64
                                                ],
                                                [
                                                    10.5,
                                                    18.8
                                                ]
                                            ],
                                            [
                                                [
                                                    11.8,
                                                    5.07
                                                ],
                                                [
                                                    11.8,
                                                    5.94
                                                ],
                                                [
                                                    11.73,
                                                    6.27
                                                ],
                                                [
                                                    11.54,
                                                    6.55
                                                ],
                                                [
                                                    11.26,
                                                    6.73
                                                ],
                                                [
                                                    10.93,
                                                    6.8
                                                ],
                                                [
                                                    10.07,
                                                    6.8
                                                ],
                                                [
                                                    9.74,
                                                    6.73
                                                ],
                                                [
                                                    9.46,
                                                    6.55
                                                ],
                                                [
                                                    9.27,
                                                    6.27
                                                ],
                                                [
                                                    9.2,
                                                    5.94
                                                ],
                                                [
                                                    9.2,
                                                    5.07
                                                ],
                                                [
                                                    9.27,
                                                    4.74
                                                ],
                                                [
                                                    9.46,
                                                    4.46
                                                ],
                                                [
                                                    9.74,
                                                    4.27
                                                ],
                                                [
                                                    10.07,
                                                    4.2
                                                ],
                                                [
                                                    10.93,
                                                    4.2
                                                ],
                                                [
                                                    11.26,
                                                    4.27
                                                ],
                                                [
                                                    11.55,
                                                    4.46
                                                ],
                                                [
                                                    11.73,
                                                    4.74
                                                ],
                                                [
                                                    11.8,
                                                    5.07
                                                ]
                                            ],
                                            [
                                                [
                                                    11.5,
                                                    9.64
                                                ],
                                                [
                                                    12.7,
                                                    10.18
                                                ],
                                                [
                                                    13.66,
                                                    11.07
                                                ],
                                                [
                                                    14.28,
                                                    12.22
                                                ],
                                                [
                                                    14.5,
                                                    13.5
                                                ],
                                                [
                                                    14.42,
                                                    14.28
                                                ],
                                                [
                                                    14.2,
                                                    15.03
                                                ],
                                                [
                                                    13.83,
                                                    15.72
                                                ],
                                                [
                                                    13.33,
                                                    16.33
                                                ],
                                                [
                                                    12.72,
                                                    16.83
                                                ],
                                                [
                                                    12.03,
                                                    17.2
                                                ],
                                                [
                                                    11.28,
                                                    17.42
                                                ],
                                                [
                                                    10.5,
                                                    17.5
                                                ],
                                                [
                                                    9.8,
                                                    17.44
                                                ],
                                                [
                                                    9.11,
                                                    17.25
                                                ],
                                                [
                                                    8.47,
                                                    16.94
                                                ],
                                                [
                                                    7.9,
                                                    16.52
                                                ],
                                                [
                                                    7.4,
                                                    16.01
                                                ],
                                                [
                                                    7.01,
                                                    15.41
                                                ],
                                                [
                                                    6.72,
                                                    14.76
                                                ],
                                                [
                                                    6.56,
                                                    14.07
                                                ],
                                                [
                                                    6.51,
                                                    13.73
                                                ],
                                                [
                                                    6.55,
                                                    13.57
                                                ],
                                                [
                                                    6.7,
                                                    13.5
                                                ],
                                                [
                                                    8.3,
                                                    13.5
                                                ],
                                                [
                                                    8.49,
                                                    13.66
                                                ],
                                                [
                                                    8.54,
                                                    13.9
                                                ],
                                                [
                                                    8.79,
                                                    14.53
                                                ],
                                                [
                                                    9.24,
                                                    15.05
                                                ],
                                                [
                                                    9.83,
                                                    15.38
                                                ],
                                                [
                                                    10.5,
                                                    15.5
                                                ],
                                                [
                                                    11.26,
                                                    15.35
                                                ],
                                                [
                                                    11.91,
                                                    14.91
                                                ],
                                                [
                                                    12.35,
                                                    14.26
                                                ],
                                                [
                                                    12.5,
                                                    13.5
                                                ],
                                                [
                                                    12.35,
                                                    12.74
                                                ],
                                                [
                                                    11.91,
                                                    12.09
                                                ],
                                                [
                                                    11.26,
                                                    11.65
                                                ],
                                                [
                                                    10.5,
                                                    11.5
                                                ],
                                                [
                                                    9.7,
                                                    11.5
                                                ],
                                                [
                                                    9.56,
                                                    11.44
                                                ],
                                                [
                                                    9.5,
                                                    11.3
                                                ],
                                                [
                                                    9.5,
                                                    8
                                                ],
                                                [
                                                    9.56,
                                                    7.86
                                                ],
                                                [
                                                    9.7,
                                                    7.8
                                                ],
                                                [
                                                    11.3,
                                                    7.8
                                                ],
                                                [
                                                    11.44,
                                                    7.86
                                                ],
                                                [
                                                    11.5,
                                                    8
                                                ],
                                                [
                                                    11.5,
                                                    9.64
                                                ]
                                            ]
                                        ]
                                    },
                                    "symbol": {
                                        "type": "CIMPolygonSymbol",
                                        "symbolLayers": [
                                            {
                                                "type": "CIMSolidStroke",
                                                "enable": true,
                                                "capStyle": "Round",
                                                "joinStyle": "Round",
                                                "lineStyle3D": "Strip",
                                                "miterLimit": 10,
                                                "width": 0,
                                                "color": [
                                                    0,
                                                    0,
                                                    0,
                                                    255
                                                ]
                                            },
                                            {
                                                "type": "CIMSolidFill",
                                                "enable": true,
                                                "color": [
                                                    88,
                                                    89,
                                                    91,
                                                    255
                                                ]
                                            }
                                        ]
                                    }
                                }
                            ],
                            "scaleSymbolsProportionally": true,
                            "respectFrame": true
                        },
                        {
                            "type": "CIMVectorMarker",
                            "enable": true,
                            "colorLocked": true,
                            "anchorPointUnits": "Relative",
                            "dominantSizeAxis3D": "Y",
                            "size": 10.5,
                            "billboardMode3D": "FaceNearPlane",
                            "frame": {
                                "xmin": -5,
                                "ymin": -5,
                                "xmax": 5,
                                "ymax": 5
                            },
                            "markerGraphics": [
                                {
                                    "type": "CIMMarkerGraphic",
                                    "geometry": {
                                        "rings": [
                                            [
                                                [
                                                    0,
                                                    5
                                                ],
                                                [
                                                    0.87,
                                                    4.92
                                                ],
                                                [
                                                    1.71,
                                                    4.7
                                                ],
                                                [
                                                    2.5,
                                                    4.33
                                                ],
                                                [
                                                    3.21,
                                                    3.83
                                                ],
                                                [
                                                    3.83,
                                                    3.21
                                                ],
                                                [
                                                    4.33,
                                                    2.5
                                                ],
                                                [
                                                    4.7,
                                                    1.71
                                                ],
                                                [
                                                    4.92,
                                                    0.87
                                                ],
                                                [
                                                    5,
                                                    0
                                                ],
                                                [
                                                    4.92,
                                                    -0.87
                                                ],
                                                [
                                                    4.7,
                                                    -1.71
                                                ],
                                                [
                                                    4.33,
                                                    -2.5
                                                ],
                                                [
                                                    3.83,
                                                    -3.21
                                                ],
                                                [
                                                    3.21,
                                                    -3.83
                                                ],
                                                [
                                                    2.5,
                                                    -4.33
                                                ],
                                                [
                                                    1.71,
                                                    -4.7
                                                ],
                                                [
                                                    0.87,
                                                    -4.92
                                                ],
                                                [
                                                    0,
                                                    -5
                                                ],
                                                [
                                                    -0.87,
                                                    -4.92
                                                ],
                                                [
                                                    -1.71,
                                                    -4.7
                                                ],
                                                [
                                                    -2.5,
                                                    -4.33
                                                ],
                                                [
                                                    -3.21,
                                                    -3.83
                                                ],
                                                [
                                                    -3.83,
                                                    -3.21
                                                ],
                                                [
                                                    -4.33,
                                                    -2.5
                                                ],
                                                [
                                                    -4.7,
                                                    -1.71
                                                ],
                                                [
                                                    -4.92,
                                                    -0.87
                                                ],
                                                [
                                                    -5,
                                                    0
                                                ],
                                                [
                                                    -4.92,
                                                    0.87
                                                ],
                                                [
                                                    -4.7,
                                                    1.71
                                                ],
                                                [
                                                    -4.33,
                                                    2.5
                                                ],
                                                [
                                                    -3.83,
                                                    3.21
                                                ],
                                                [
                                                    -3.21,
                                                    3.83
                                                ],
                                                [
                                                    -2.5,
                                                    4.33
                                                ],
                                                [
                                                    -1.71,
                                                    4.7
                                                ],
                                                [
                                                    -0.87,
                                                    4.92
                                                ],
                                                [
                                                    0,
                                                    5
                                                ]
                                            ]
                                        ]
                                    },
                                    "symbol": {
                                        "type": "CIMPolygonSymbol",
                                        "symbolLayers": [
                                            {
                                                "type": "CIMSolidStroke",
                                                "enable": true,
                                                "capStyle": "Round",
                                                "joinStyle": "Round",
                                                "lineStyle3D": "Strip",
                                                "miterLimit": 10,
                                                "width": 0.5,
                                                "color": [
                                                    167,
                                                    169,
                                                    172,
                                                    255
                                                ]
                                            },
                                            {
                                                "type": "CIMSolidFill",
                                                "enable": true,
                                                "color": [
                                                    255,
                                                    255,
                                                    255,
                                                    255
                                                ]
                                            }
                                        ]
                                    }
                                }
                            ],
                            "scaleSymbolsProportionally": true,
                            "respectFrame": true
                        }
                    ],
                    "haloSize": 1,
                    "scaleX": 1,
                    "angleAlignment": "Display",
                    "version": "2.0.0",
                    "build": "8933"
                }
            })
        }
    }
}