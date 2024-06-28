import { Component, OnInit } from "@angular/core";
import { MatDialogRef } from "@angular/material/dialog";
import { MatSnackBar } from "@angular/material/snack-bar";

@Component({
  selector: "app-login",
  templateUrl: "./login.component.html",
  styleUrls: ["./login.component.css"],
})
export class LoginComponent implements OnInit {
  hide = true;
  user: string;
  pass: string;
  usuarioId: number;
  name: string;
  lastname: string;
  status: string;
  functions: string[];
  rol: string;
  showProgressBar: boolean = false;

  // Usuarios definidos en el código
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
  ];

  constructor(
    private dialogRef: MatDialogRef<LoginComponent>,
    private _snackBar: MatSnackBar,
  ) { }

  ngOnInit() {
    this.dialogRef.addPanelClass("loginDialog");
  }

  limpiarLogin(): void {
    this.user = "";
    this.pass = "";
  }

  openSnackBar(message) {
    this._snackBar.open(message, "", {
      duration: 2000,
      horizontalPosition: "center",
      verticalPosition: "top",
    });
  }

  async validacion(): Promise<void> {
    this.showProgressBar = true;
    const user = {
      usuario: this.user,
      clave: this.pass,
    };

    const foundUser = this.usuarios.find(u => u.usuario === user.usuario && u.clave === user.clave);

    if (foundUser) {
      this.status = foundUser.estado;
      if (this.status === "Activo") {
        this.name = foundUser.nombre;
        this.lastname = foundUser.apellido;
        this.rol = foundUser.rol;
        this.functions = foundUser.funciones.split("*");

        this.openSnackBar(
          "Ingreso Correcto: " + this.name + " " + this.lastname
        );
        this.dialogRef.close();
      } else {
        this.openSnackBar(
          "Usuario " + this.status
        );
      }
    } else {
      this.showProgressBar = false;
      this.openSnackBar("Datos de ingreso incorrectos");
      this.limpiarLogin();
    }
  }
}
