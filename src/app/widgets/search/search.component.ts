import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormGroup, FormControl, Validators } from '@angular/forms';
import { MapService } from "../../view/services/map.service";
import { environment } from "../../../environments/environment";

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit, OnDestroy {

  sqlForm = new FormGroup({
    capa: new FormControl('', Validators.required) as any,
    atributo: new FormControl('', Validators.required) as any,
    condicion: new FormControl('', Validators.required) as any,
    valor: new FormControl('', Validators.required) as any,
  });

  catastralForm = new FormGroup({
    codigo_ant: new FormControl(''),
    codigo: new FormControl(''),
    matricula: new FormControl('')
  });

  observatorioForm = new FormGroup({
    palabraClave: new FormControl('', Validators.required)
  })

  viewCatastral = environment.modules.searchCatastral;
  layers: any;
  layerControl = new FormControl('');
  selectForm = 0;
  progressBar = false;
  noResults: boolean;
  searchResults: any[] = [];
  searchResultsOferta: any[] = [];
  searchResultsDemanda: any[] = [];
  highlightItem: any;
  validCatastral = false;
  projectEnvironment = environment;

  constructor(protected mapService: MapService) { }

  ngOnInit(): void {
    this.layers = this.mapService.getViewMap().map.allLayers;
  }

  ngOnDestroy() {
    this.clear();
  }
  //this removes accents
  unaccentAndLower(text) {
    // Replace accented characters with their unaccented equivalents
    const unaccentedText = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    // Lowercase the unaccented text
    const lowerText = unaccentedText.toLowerCase();
    return lowerText;
  }

  searchFeatures() {
    this.searchResults = [];
    this.progressBar = true;
    let consulta = "";

    switch (this.selectForm) {

      case 0:

        const layerOferta = this.layers.find(function (layer) {
          return layer.title.toLowerCase().includes('oferta') && layer.type === 'feature';
        });
        const layerDemanda = this.layers.find(function (layer) {
          return layer.title.toLowerCase().includes('demanda') && layer.type === 'feature';
        });

        const observePalabraClave = this.unaccentAndLower(this.observatorioForm.value.palabraClave);

        const consulta_oferta =  `Lower(oferta_ciiu1_des) LIKE '%${observePalabraClave}%' OR Lower(oferta_ciiu2_des) LIKE '%${observePalabraClave}%' OR Lower(oferta_ciiu3_des) LIKE '%${observePalabraClave}%' OR Lower(oferta_ciiu4_des) LIKE '%${observePalabraClave}%'`;
        const consulta_demanda = `Lower(interes) LIKE '%${observePalabraClave}%' OR Lower(descripcion_ciiu) LIKE '%${observePalabraClave}%'`;

        layerOferta.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta_oferta,
        }).then((response_oferta) => {
          this.progressBar = false;
          if (response_oferta.features.length != 0) {
            this.searchResultsOferta = response_oferta.features;
            this.noResults = this.searchResultsOferta.length === 0 && this.searchResultsDemanda.length === 0;

          }
        });

        layerDemanda.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta_demanda,
        }).then((response_demanda) => {
          this.progressBar = false;
          if (response_demanda.features.length != 0) {
            this.searchResultsDemanda = response_demanda.features;
            this.noResults = this.searchResultsOferta.length === 0 && this.searchResultsDemanda.length === 0;

          }
        });

        break

      case 1:

        const { atributo } = this.sqlForm.value;
        const searchValue = this.sqlForm.value.valor.toLowerCase();
        const fieldName = atributo.type === 'string'
          ? `Lower(${atributo.name}) ${this.sqlForm.value.condicion}`
          : `${atributo.name} ${this.sqlForm.value.condicion}`;

        consulta = searchValue && fieldName
          ? `${fieldName} ${this.sqlForm.value.condicion == 'like' ? `'%${searchValue}%'` : `'${searchValue}'`}`
          : '';

        this.sqlForm.value.capa.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta || "1=1",
          start: 0,
          num: 1000
        }).then((response) => {
          this.progressBar = false;
          if (response.features.length) {
            this.searchResults = response.features;
            this.noResults = false;
          } else {
            this.noResults = true;
          }
        });

        break

      case 2:

        consulta = `${Object.keys(this.catastralForm.value)[0]} = '${Object.values(this.catastralForm.value)[0]}'`;

        this.layers.forEach(layer => {
          if (layer.title.includes("Terreno") || layer.title.includes("Predio")) {
            layer.queryFeatures({
              returnGeometry: true,
              outFields: ["*"],
              where: consulta,
              start: 0,
              num: 1000
            }).then((response) => {
              if (response.features.length != 0) {
                this.searchResults = response.features;
                this.noResults = false;
              } else {
                this.noResults = true;
              }
              this.progressBar = false;
            })
          }
        });
        break
    }
  }

  inputForm(event) {
    if (event.target.value != "") {
      this.validCatastral = true;
      Object.keys(this.catastralForm.controls).forEach(element => {
        if (element != event.target.attributes[3].nodeValue) {
          this.catastralForm.controls[element].disable();
        }
      });
    } else {
      this.validCatastral = false;
      Object.keys(this.catastralForm.controls).forEach(element => {
        this.catastralForm.controls[element].enable();
      });
    }
  }

  viewAttributesFeature(feature) {
    if (this.mapService.getViewMap().popup.visible) {
      this.mapService.getViewMap().popup.visible = false;
    }
    this.mapService.getViewMap().popup.dockEnabled = true;
    this.mapService.getViewMap().popup.spinnerEnabled = true;
    this.mapService.getViewMap().popup.collapseEnabled = false;
    this.mapService.getViewMap().popup.highlightEnabled = false;
    this.mapService.getViewMap().popup.dockOptions = {
      buttonEnabled: false,
      position: 'bottom-center'
    };
    this.mapService.getViewMap().popup.open({
      features: [feature]
    });
  }

  zoomFeature(feature) {
    console.log(feature)
    const viewMap = this.mapService.getViewMap();
    const popup = viewMap.popup;
    const layer = feature.layer || feature.sourceLayer.layer;

    viewMap.goTo(feature);

    popup.visible ? popup.close() : null
    viewMap.whenLayerView(layer).then(layerView => {
      this.highlightItem ? this.highlightItem.remove() : null
      this.highlightItem = layerView.highlight(feature)
    });
  }

  clear() {
    this.searchResults = [];
    this.searchResultsOferta = [];
    this.searchResultsDemanda = [];
    this.progressBar = false;
    this.validCatastral = false;
    this.noResults = false;
    this.observatorioForm.setValue({
      palabraClave: ""
    })
    this.sqlForm.setValue({ capa: "", atributo: "", condicion: "", valor: "" });
    this.catastralForm.setValue({ codigo_ant: "", codigo: "", matricula: "" });
    Object.keys(this.catastralForm.controls).forEach(element => {
      this.catastralForm.controls[element].enable();
    });
    if (this.highlightItem) {
      this.highlightItem.remove()
    }

  }

  removeFeature(feature) {
    this.searchResults = this.searchResults.filter(item => item !== feature)
    this.searchResultsOferta = this.searchResultsOferta.filter(item => item !== feature)
    this.searchResultsDemanda = this.searchResultsDemanda.filter(item => item !== feature)
  }

  //filtra la capa de HotSpot para que no salga en la busqueda
  filterLayers(layers) {
    let filteredLayers = layers.items.filter(item => {
      return !item.title.includes("HotSpot")
    })
    return filteredLayers
  }

}
