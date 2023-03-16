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
  noResults = false;
  searchResults: any[] = [];
  searchResultsOferta: any[] = [];
  searchResultsDemanda: any[] = [];
  highlightItem: any;
  validCatastral = false;
  projectEnvironment = environment;

  constructor(protected mapService: MapService) { }

  ngOnInit(): void {
    this.layers = this.mapService.getViewMap().map.layers;
  }

  ngOnDestroy() {
    this.clear();
  }

  searchFeatures() {
    this.searchResults = [];
    this.progressBar = true;
    let consulta = "";

    switch (this.selectForm) {

      case 0:
        //OJO EL VALOR ESTA QUEMADO DS
        const layerOferta = this.layers.items[2].layers.items[1]
        const layerDemanda = this.layers.items[2].layers.items[0]

        let consulta_oferta = "Lower(oferta_ciiu1_des) LIKE '%"
          + this.observatorioForm.value.palabraClave.toLowerCase()
          + "%' OR Lower(oferta_ciiu2_des) LIKE '%"
          + this.observatorioForm.value.palabraClave.toLowerCase()
          + "%' OR Lower(oferta_ciiu3_des) LIKE '%"
          + this.observatorioForm.value.palabraClave.toLowerCase()
          + "%' OR Lower(oferta_ciiu4_des) LIKE '%"
          + this.observatorioForm.value.palabraClave.toLowerCase()
          + "%'";

        let consulta_demanda = "Lower(intereses) LIKE '%"
          + this.observatorioForm.value.palabraClave.toLowerCase()
          + "%' OR Lower( oferta_c_1) LIKE '%"
          + this.observatorioForm.value.palabraClave.toLowerCase()
          + "%'";

        layerOferta.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta_oferta,
        }
        ).then((response_oferta) => {
          this.progressBar = false;
          if (response_oferta.features.length != 0) {
            this.searchResultsOferta = response_oferta.features;
            this.noResults = false;
          }
        });

        layerDemanda.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta_demanda,
        }
        ).then((response_demanda) => {
          this.progressBar = false;
          if (response_demanda.features.length != 0) {
            this.searchResultsDemanda = response_demanda.features;
            this.noResults = false;
          }
        });

        if (this.searchResultsOferta.length == 0 && this.searchResultsDemanda.length == 0){
          this.noResults = true;
        }
        break

      case 1:

        if (this.sqlForm.value.condicion == 'like') {
          consulta = "Lower(" + this.sqlForm.value.atributo.name + ") " + this.sqlForm.value.condicion + " '%" + this.sqlForm.value.valor.toLowerCase() + "%'";
        } else {
          consulta = "Lower(" + this.sqlForm.value.atributo.name + ") " + this.sqlForm.value.condicion + " '" + this.sqlForm.value.valor.toLowerCase() + "'";
        }

        this.sqlForm.value.capa.outFields = ["*"];
        this.sqlForm.value.capa.queryFeatures({
          returnGeometry: true,
          outFields: ["*"],
          where: consulta,
          start: 0,
          num: 1000
        }).then((response) => {
          this.progressBar = false;
          if (response.features.length != 0) {
            this.searchResults = response.features;
            this.noResults = false;
          } else {
            this.noResults = true;
          }
        });

        break

      case 2:

        consulta = Object.keys(this.catastralForm.value)[0] + " = '" + Object.values(this.catastralForm.value)[0] + "'";

        this.layers.forEach(group => {
          group.layers.forEach(layer => {
            if (layer.title.includes("Terreno") || layer.title.includes("Predios")) {
              layer.queryFeatures({
                returnGeometry: true,
                outFields: ["*"],
                where: consulta,
                start: 0,
                num: 1000
              }).then((response) => {
                if (this.searchResults.length == 0) {
                  this.progressBar = false;
                  if (response.features.length != 0) {
                    this.searchResults = response.features;
                    this.noResults = false;
                  } else {
                    this.noResults = true;
                  }
                }
              })
            }
          });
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
    var featureLayerView;
    this.mapService.getViewMap().goTo(feature);
    if (this.mapService.getViewMap().popup.visible) {
      this.mapService.getViewMap().popup.visible = false;
    }
    this.mapService.getViewMap().whenLayerView(feature.layer)
      .then(function (layerView) {
        featureLayerView = layerView;
        if (this.highlightItem) {
          this.highlightItem.remove();
        }
        this.highlightItem = layerView.highlight(feature);
      }.bind(this));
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
