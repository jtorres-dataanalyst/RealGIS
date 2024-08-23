import { Component, OnInit, ViewEncapsulation } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
  encapsulation: ViewEncapsulation.None
})
export class LoginComponent implements OnInit {
  hide = true;
  user: string = '';
  pass: string = '';
  usuarioId: number;
  name: string;
  lastname: string;
  status: string;
  functions: string[];
  rol: string;
  showProgressBar: boolean = false;

  private usuarios = [
    {
      usuario: "Realtix",
      clave: "R34lt1x2024",
      nombre: "Realtix",
      apellido: "Realidad",
      estado: "Activo",
      rol: "Admin",
      funciones: "Settings*Layers*Search*Create Active*Views*Zoom*Measure Line*Measure Polygon",
    },
    {
      usuario: "Banistmo1",
      clave: "Banistmo2024",
      nombre: "User",
      apellido: "Banistmo",
      estado: "Activo",
      rol: "Usuario",
      funciones: "Search*Zoom*Measure Line",
    },
    {
      usuario: "Banistmo2",
      clave: "Banistmo2024",
      nombre: "User",
      apellido: "Banistmo2",
      estado: "Activo",
      rol: "Usuario",
      funciones: "Search*Zoom*Measure Line",
    },
    {
      usuario: "gduarte",
      clave: "1A`A#'9xf92y",
      nombre: "García",
      apellido: "Duarte",
      estado: "Activo",
      rol: "Usuario",
      funciones: "Search*Zoom*Measure Line",
    },
  ];

  constructor(
    private dialogRef: MatDialogRef<LoginComponent>,
    private _snackBar: MatSnackBar,
  ) {}

  ngOnInit() {
    this.dialogRef.addPanelClass("loginDialog");
  }

  limpiarLogin(): void {
    this.user = "";
    this.pass = "";
  }

  openSnackBar(message: string) {
    this._snackBar.open(message, "", {
      duration: 2000,
      horizontalPosition: "center",
      verticalPosition: "top",
    });
  }

  async validacion(): Promise<void> {
    if (!this.user || !this.pass) {
      this.openSnackBar("Por favor, ingrese usuario y contraseña");
      return;
    }

    this.showProgressBar = true;

    const foundUser = this.usuarios.find(u => u.usuario === this.user && u.clave === this.pass);

    if (foundUser) {
      this.status = foundUser.estado;
      if (this.status === "Activo") {
        this.name = foundUser.nombre;
        this.lastname = foundUser.apellido;
        this.rol = foundUser.rol;
        this.functions = foundUser.funciones.split("*");

        this.openSnackBar(
          `Bienvenido, ${this.name} ${this.lastname}`
        );
        setTimeout(() => {
          this.dialogRef.close({success: true, user: foundUser});
        }, 1000);
      } else {
        this.showProgressBar = false;
        this.openSnackBar(`Usuario ${this.status}`);
      }
    } else {
      this.showProgressBar = false;
      this.openSnackBar("Datos de ingreso incorrectos");
      this.limpiarLogin();
    }
  }
}